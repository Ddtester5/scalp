import type { CoinConfig } from "./types";

export const BINGX_COINS_CONFIG: CoinConfig[] = [


    {
        SYMBOL: "WFI/USDT",
        USDT_QUANTITY: 40,
        STOP_LOSS_PCT: 5,
        SELL_RANGE: 0.7,
        BUY_RANGE: 0.1,
        TRADE_INTERVAL_MS: 15000,
        INTERVAL_AFTER_STOPLOSS_MS: 5 * 60 * 60 * 1000,
        ORDER_TIMEOUT_MS: 10 * 60 * 1000,
        ANALIZE_INTERVAL_CANDLES: 100,
        CANDLES_INTERVAL: "30",
        LOOCAL_LOOKBACK: 100,
        MIN_RANGE_PCT: 0,
        MAX_RANGE_PCT: 100,
        MAX_TREND_FACTOR: 0.99,
    },
    {
        SYMBOL: "MBG/USDT",
        USDT_QUANTITY: 200,
        STOP_LOSS_PCT: 2,
        SELL_RANGE: 0.7,
        BUY_RANGE: 0.1,
        TRADE_INTERVAL_MS: 15000,
        INTERVAL_AFTER_STOPLOSS_MS: 5 * 60 * 60 * 1000,
        ORDER_TIMEOUT_MS: 3 * 60 * 1000,
        ANALIZE_INTERVAL_CANDLES: 16,
        CANDLES_INTERVAL: "30",
        LOOCAL_LOOKBACK: 16,
        MIN_RANGE_PCT: 0,
        MAX_RANGE_PCT: 100,
        MAX_TREND_FACTOR: 0.99,
    },
    {
        SYMBOL: "CTM/USDT",
        USDT_QUANTITY: 150,
        STOP_LOSS_PCT: 2,
        SELL_RANGE: 0.7,
        BUY_RANGE: 0.1,
        TRADE_INTERVAL_MS: 15000,
        INTERVAL_AFTER_STOPLOSS_MS: 5 * 60 * 60 * 1000,
        ORDER_TIMEOUT_MS: 3 * 60 * 1000,
        ANALIZE_INTERVAL_CANDLES: 16,
        CANDLES_INTERVAL: "30",
        LOOCAL_LOOKBACK: 16,
        MIN_RANGE_PCT: 0,
        MAX_RANGE_PCT: 100,
        MAX_TREND_FACTOR: 0.99,
    },


];
