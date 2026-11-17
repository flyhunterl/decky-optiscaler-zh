import { afterEach, describe, expect, it } from "vitest";
import { pickLang, setLang, lang, t as translate, subscribeLang } from "./i18n";

describe("pickLang", () => {
  it("follows the webview locale", () => {
    expect(pickLang("pl-PL", undefined)).toBe("pl");
    expect(pickLang("pl", "english")).toBe("pl");
  });

  it("trusts the Steam language when the webview stays English", () => {
    expect(pickLang("en-US", "polish")).toBe("pl");
    expect(pickLang("", "polish")).toBe("pl");
  });

  it("falls back to English", () => {
    expect(pickLang("en-US", "english")).toBe("en");
    expect(pickLang("de-DE", "german")).toBe("en");
    expect(pickLang(undefined, undefined)).toBe("en");
  });
});


afterEach(() => setLang("zh"));

describe("Chinese fork integration", () => {
  it("starts in Chinese", () => {
    expect(lang()).toBe("zh");
  });

  it("recognizes Chinese locales without breaking upstream language detection", () => {
    expect(pickLang("zh-CN", "english")).toBe("zh");
    expect(pickLang("en-US", "schinese")).toBe("zh");
    expect(pickLang(undefined, "tchinese")).toBe("zh");
  });

  it("translates the launch and wiki status messages", () => {
    expect(translate("Launch options not set")).toBe("启动选项未设置");
    expect(translate("Following the wiki entry")).toBe("正在跟随 wiki 条目");
  });

  it("supports upstream positional and older named placeholders", () => {
    expect(translate("Installed as {0}.", ["dxgi.dll"])).toBe("已安装为 dxgi.dll。");
    expect(translate("Installed as {filename}.", { filename: "dxgi.dll" })).toBe("已安装为 dxgi.dll。");
    expect(translate("{count} files set aside", { count: 0 })).toBe("已备份 0 个文件");
  });

  it("does not reinterpret values containing placeholder syntax", () => {
    expect(translate("{0} ({1})", ["{1}", "dxgi.dll"])).toBe("{1}（dxgi.dll）");
    expect(translate("unknown {0} {1}", [0])).toBe("unknown 0 {1}");
  });

  it("falls back safely for unknown and prototype keys", () => {
    expect(translate("new upstream message")).toBe("new upstream message");
    expect(translate("constructor")).toBe("constructor");
    expect(translate("toString")).toBe("toString");
  });

  it("preserves backend names and writes no translated identifiers", () => {
    expect(translate("FSR 4 Lite — Steam Deck")).toBe("FSR 4 Lite — Steam Deck");
    expect(translate("DLSSG via Streamline")).toBe("DLSSG via Streamline");
    expect(translate("WINEDLLOVERRIDES=\"dxgi=n,b\" %command%")).toBe("WINEDLLOVERRIDES=\"dxgi=n,b\" %command%");
  });

  it("keeps English fallback and Polish available", () => {
    setLang("en");
    expect(translate("Launch options not set")).toBe("Launch options not set");
    setLang("pl");
    expect(translate("Launch options not set")).not.toBe("Launch options not set");
  });

  it("notifies subscribed UI roots exactly when the language changes", () => {
    let updates = 0;
    const unsubscribe = subscribeLang(() => updates++);
    setLang("en");
    setLang("en");
    expect(updates).toBe(1);
    unsubscribe();
    setLang("zh");
    expect(updates).toBe(1);
  });
});
