const React = require('react');
const { act, create } = require('react-test-renderer');
let mockBlur;
const mockNav = jest.fn();
const mockState = {unlockedReports:{},onboardingSeen:false,pro:{owned:false}};
jest.mock('expo-router',()=>({
 Link:'Link',router:{navigate:mockNav},
 useFocusEffect:fn=>require('react').useEffect(()=>{mockBlur=fn();return mockBlur},[fn])
}));
jest.mock('../src/state/useGames',()=>({useGames:()=>({})}));
jest.mock('../src/state/useApp',()=>({useAppState:()=>mockState,appStateStore:()=>({
 getState:()=>mockState,markOnboardingSeen:()=>{mockState.onboardingSeen=true}
})}));
jest.mock('../src/components/ui',()=>({Card:'Card',Button:'Button',colors:{},styles:{}}));
const Home=require('../src/app/index').default;
const {createAppStateStore}=require('../src/state/appStateStore');
const {newAppState}=require('../src/model/entitlements');
beforeEach(()=>{jest.useFakeTimers(); mockNav.mockReset();mockState.onboardingSeen=false;mockState.pro.owned=false;mockBlur=undefined});
afterEach(()=>jest.useRealTimers());
test.each(['left','free','paid'])('welcome timing %s',mode=>{
 mockState.pro.owned=mode==='paid';
 let tree;
 act(()=>{tree=create(React.createElement(Home))});
 if(mode==='left')act(()=>mockBlur?.());
 act(()=>jest.advanceTimersByTime(750));
 act(()=>tree.unmount());
 expect(mockNav).toHaveBeenCalledTimes(mode==='free'?1:0);
});
test('signed export and cooldown retain prior unlocks and Pro across restart',()=>{
 let data=newAppState(new Date(0));
 data.pro={owned:true,transactionId:'sample'};
 data.unlockedReports={prior:{gameId:'1',reason:'legacy',at:new Date(0).toISOString()}};
 const prior=JSON.stringify(data.unlockedReports);
 let days=1;
 const open=()=>createAppStateStore({load:()=>JSON.parse(JSON.stringify(data)),save:x=>{data=x}},()=>[],()=>new Date(days*86400000));
 const s=open();
 expect(s.recordSignedExport('1')).toBe(true);
 s.markReviewRequested('1');
 expect(open().recordSignedExport('1')).toBe(false);
 expect(open().recordSignedExport('2')).toBe(false);
 days=121;
 expect(open().recordSignedExport('2')).toBe(true);
 expect(JSON.stringify(data.unlockedReports)).toBe(prior);
 expect(data.pro).toEqual({owned:true,transactionId:'sample'});
});
