# 女媧蒸餾實驗故事書 v5｜單一共用放大閱讀器

## 為什麼重做
前幾版每一類內容都有自己的 Overlay。
在 3D 翻書正頁 / 背頁 / 續頁環境中，互動狀態過多。

本版改成：
- 全站只有 1 個 Universal Reader
- 6 種內容只保存為 template
- 所有「放大閱讀」都只是 `reader key`
- 整張摘要卡都可以點，不只是右上角小按鈕
- 事件在 capture phase 攔截，早於翻書 click handler
- 另提供書本外固定「放大閱讀快速入口」

## 六種 Reader Key
- sources
- workflow
- quick
- acceptance
- discussion
- downloads

## 下載中心
8 份資料全部直接依實際檔案重新建立。
