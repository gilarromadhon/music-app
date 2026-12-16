import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { createTransform, persistReducer, PersistConfig, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";
import counterReducer from "./counterSlice";
import cartSlice from "./cartSlice";
import loadingSlice from "./loadingSlice";
import trackSlice, { initialTrackState, TrackState } from "./trackSlice";
import likedSlice from "./likedSlice";
import recommendSlice from "./listSong/recommendSlice";

// Browsers block autoplay after a reload, so a restored track always starts paused.
// Defaults fill in fields that older saved states do not have (queue, shuffle, ...).
const pauseRestoredTrack = createTransform<TrackState, TrackState>(
  (inbound) => inbound,
  (outbound) => ({
    ...initialTrackState,
    ...outbound,
    currentTrack: outbound.currentTrack ? { ...outbound.currentTrack, isPlay: false } : null,
  }),
  { whitelist: ["track"] }
);

const rootReducer = combineReducers({
  counter: counterReducer,
  cart: cartSlice,
  loading: loadingSlice,
  track: trackSlice,
  liked: likedSlice,
  song: recommendSlice
  // other slices
});

const persistConfig: PersistConfig<ReturnType<typeof rootReducer>> = {
  key: "root",
  storage,
  whitelist: ["liked", "track"],
  transforms: [pauseRestoredTrack],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export default store;

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
