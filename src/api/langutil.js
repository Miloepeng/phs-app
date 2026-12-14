import en_us from './lang/en_us.json'
import ms_my from './lang/ms_my.json'
import zh_cn from './lang/zh_cn.json'
import ta_in from './lang/ta_in.json'

var langFile = en_us

export function setLangUpdated(langName) {
    langName = normalizeLangName(langName)
    switch(langName) {
        case "english":
            langFile = en_us
            break
        case "mandarin":
            langFile = zh_cn
            break
        case "malay":
            langFile = ms_my
            break
        case "tamil":
            langFile = ta_in
            break
        default:
            console.log("Tried to parse unknown language " + langName + " for report!")
            langFile = en_us
            return false
      }
      return true
}

export function parseFromLangKey(key, ...args) {
    let text = langFile[key]
    for (let [index, val] of args.entries()) {
        text = text.replace(`{${index}}`, val)
    }
    return text
}

export function normalizeLangName(langName) {
    return String(langName || 'english').toLowerCase()
}
