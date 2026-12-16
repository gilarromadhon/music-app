import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { createTransform, persistReducer, PersistConfig, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";
import trackSlice from "./trackSlice";
import likedSlice from "./likedSlice";
import playlistSlice from "./playlistSlice";
import { sanitizeLiked, sanitizePlaylists, sanitizeTrack } from "./sanitize";

// Saved data is checked before use (see sanitize.ts); a restored track always starts paused,
// because browsers block autoplay after a reload.
const sanitizeSaved = createTransform<unknown, unknown, RootReducerState>(
  (inbound) => inbound,
  (outbound, key) => {
    if (key === "liked") return sanitizeLiked(outbound);
    if (key === "playlists") return sanitizePlaylists(outbound);
    if (key === "track") return sanitizeTrack(outbound);
    return outbound;
  }
);

const rootReducer = combineReducers({
  track: trackSlice,
  liked: likedSlice,
  playlists: playlistSlice,
});

type RootReducerState = ReturnType<typeof rootReducer>;

const persistConfig: PersistConfig<RootReducerState> = {
  key: "root",
  storage,
  whitelist: ["liked", "track", "playlists"],
  transforms: [sanitizeSaved],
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
export type AppDispatch = typeof store.dispatch;
