// CloudFront Functions（viewer request, cloudfront-js-2.0）
// 旧URLのリダイレクトと末尾スラッシュの統一（以前の vercel.json の redirects と trailingSlash: true）を行い、
// ディレクトリ URL を index.html に補う。scripts/verify-cloudfront-redirects.js で確認できる。
// Vercel では多段だったリダイレクト（末尾スラッシュ付与 → 本来の移動先）を1回にまとめている。

// 旧 設定推測要素ページ /setGuessElement/{dir}/ → 機種ページ /machines/{id}/#guess-element（2026-11-18 に統合）。
// 原稿のフォルダ名（camelCase）と機種ID（snake_case）の対応。scripts/verify-cloudfront-redirects.js が機種データと一致するか確認する。
// ここに無いフォルダは、ビルドが置く転送ページ（meta refresh）で機種ページへ移る。
var GUESS_PAGES = {
    "akudamaDrive": "akudama_drive",
    "alexBt": "alex_bt",
    "animalSlotDotch": "animal_slot_dotch",
    "aobuta": "aobuta",
    "assaultLily": "assault_lily",
    "azurlane": "azurlane",
    "bakemonogatari": "bakemonogatari",
    "baki": "baki",
    "banchouBanzuke": "banchou_banzuke",
    "basilisk4": "basilisk4",
    "bigDreamGoldenPusher": "big_dream_golden_pusher",
    "biohazard5": "biohazard5",
    "biohazardRe3": "biohazard_re3",
    "birdieWing": "birdie_wing",
    "blueReflectionTei": "blue_reflection_tei",
    "bofuri": "bofuri",
    "creaHihouden": "crea_hihouden",
    "darkHibi": "dark_hibi",
    "discupUltraremix": "discup_ultraremix",
    "dmc5": "dmc5",
    "enen": "enen",
    "enen2": "enen2",
    "eurekaSevenArt": "eureka_seven_art",
    "evaBt": "eva_bt",
    "gareiZeroRe": "garei_zero_re",
    "garoYami": "garo_yami",
    "goblinSlayer2": "goblin_slayer2",
    "godEater": "god_eater",
    "godzillaEva2": "godzilla_eva2",
    "granbelm": "granbelm",
    "gundamUnicornKakuseiDrive": "gundam_unicorn_kakusei_drive",
    "haihaiShiosaiRe": "haihai_shiosai_re",
    "haremAceBt": "harem_ace_bt",
    "hihouden": "hihouden",
    "hokuto": "hokuto",
    "hokutoTensei2": "hokuto_tensei2",
    "isekaiQuartetBt": "isekai_quartet_bt",
    "izaBanchou": "iza_banchou",
    "jashinChan": "jashin_chan",
    "jormungand": "jormungand",
    "juoh": "juoh",
    "kabaneri": "kabaneri",
    "kabaneriUnato": "kabaneri_unato",
    "kaguyaSama": "kaguya_sama",
    "kaijin": "kaijin",
    "kanojoOkarishimasu": "kanojo_okarishimasu",
    "karakuri": "karakuri",
    "karakuri2": "karakuri2",
    "kerotto5Bt": "kerotto5_bt",
    "koukaku": "koukaku",
    "kyokouSuiritr": "kyokou_suiritr",
    "lbSlotGalfy": "lb_slot_galfy",
    "lbTripleCrownSeven": "lb_triple_crown_seven",
    "lycorisRecoil": "lycoris_recoil",
    "magireco": "magireco",
    "mahoako": "mahoako",
    "majoToYaju": "majo_to_yaju",
    "mierukochan": "mierukochan",
    "millionGodKiseki": "million_god_kiseki",
    "mogumoguFurinkazan": "mogumogu_furinkazan",
    "monhanRise": "monhan_rise",
    "monhanSunbreak": "monhan_sunbreak",
    "monkeyTurnV": "monkey_turn_v",
    "mushoku": "mushoku",
    "nanatsuMaken": "nanatsu_maken",
    "nangokuSodachiSpecial": "nangoku_sodachi_special",
    "okidokiDuo": "okidoki_duo",
    "onimusha3": "onimusha3",
    "oshiBanchou4": "banchou4",
    "otome4": "otome4",
    "paripiKoumei": "paripi_koumei",
    "prismNana": "prism_nana",
    "ragnador": "ragnador",
    "railgun2": "railgun2",
    "revuestarlight": "revuestarlight",
    "rooteisu": "rooteisu",
    "sao2": "sao2",
    "saoGgo": "sao_ggo",
    "sbj": "sbj",
    "seiyaOugon": "seiya_ougon",
    "sengokuCollection6": "sengoku_collection6",
    "sengokuOtome5": "sengoku_otome5",
    "shakeBt": "shake_bt",
    "shinuchiYoshimune": "shinuchi_yoshimune",
    "smasloHanabi": "smaslo_hanabi",
    "streetFighter6": "street_fighter6",
    "superBinMusume": "super_bin_musume",
    "superRioAce2": "super_rio_ace2",
    "tacoSlot": "taco_slot",
    "taktOpDestiny": "takt_op_destiny",
    "tekken6": "tekken6",
    "tenken": "tenken",
    "tenten": "tenten",
    "thunderV": "thunder_v",
    "toaruIndex2": "toaru_index2",
    "tokyoGhoul": "tokyo_ghoul",
    "tokyoRevengers": "tokyo_revengers",
    "toloveru": "toloveru",
    "tondemoSkill": "tondemo_skill",
    "twinAngel2": "twin_angel2",
    "ultramanFinal": "ultraman_final",
    "umineko2": "umineko2",
    "valvrave": "valvrave",
    "valvrave2": "valvrave2",
    "vivy": "vivy",
    "worldDaistar": "world_daistar",
    "yabachiba": "yabachiba",
    "yajikitaMairu": "yajikita_mairu",
    "yoshimune": "yoshimune",
    "zegapainEtr": "zegapain_etr",
    "zenigata5": "zenigata5",
    "zettai4": "zettai4",
};

function handler(event) {
    var request = event.request;
    var uri = request.uri;
    var m;

    // wwwなし（apex）→ www。パスとクエリはそのまま渡す
    if (request.headers.host && request.headers.host.value === "pachislot-setting.com") {
        return redirect("https://www.pachislot-setting.com" + uri, request);
    }

    if (uri === "/index.html") {
        return redirect("/", request);
    }

    // /guide/:slug・/articles/:slug（拡張子なし）→ /guide/:slug.html
    m = uri.match(/^\/(?:guide|articles)\/([^.\/]+)\/?$/);
    if (m) {
        return redirect("/guide/" + m[1] + ".html", request);
    }

    // 拡張子付きの /articles/:slug → /guide/:slug
    m = uri.match(/^\/articles\/([^\/]+?)\/?$/);
    if (m) {
        return redirect("/guide/" + m[1], request);
    }

    // 旧サブページ /machines/:machineId/(ceiling|setting|beginner) → /machines/:machineId/
    m = uri.match(/^\/machines\/([^\/]+)\/(?:ceiling|setting|beginner)\/?$/);
    if (m) {
        return redirect("/machines/" + m[1] + "/", request);
    }

    // 旧 設定推測要素ページ → 機種ページ（フラグメントはブラウザが付け直さないので、移動先に #guess-element を付ける）
    m = uri.match(/^\/setGuessElement\/([^\/]+)(?:\/|\/index\.html)?$/);
    if (m && GUESS_PAGES[m[1]]) {
        return redirect("/machines/" + GUESS_PAGES[m[1]] + "/", request, "#guess-element");
    }

    // trailingSlash: true … ファイル名（拡張子付き）はスラッシュを外し、それ以外は付ける
    var endsWithSlash = uri.slice(-1) === "/";
    var path = endsWithSlash ? uri.slice(0, -1) : uri;
    var lastSegment = path.slice(path.lastIndexOf("/") + 1);
    var isFile = lastSegment.indexOf(".") !== -1;
    if (endsWithSlash && isFile) {
        return redirect(path, request);
    }
    if (!endsWithSlash && !isFile) {
        return redirect(uri + "/", request);
    }

    // S3 は非公開（OAC）なので、ディレクトリ URL の index.html は自分で補う
    if (endsWithSlash) {
        request.uri = uri + "index.html";
    }
    return request;
}

function redirect(location, request, fragment) {
    return {
        statusCode: 308,
        statusDescription: "Permanent Redirect",
        headers: { location: { value: location + queryString(request.querystring) + (fragment || "") } },
    };
}

// event.request.querystring（{ key: { value, multiValue } }）を "?a=1&b=2" に戻す
function queryString(querystring) {
    var parts = [];
    Object.keys(querystring).forEach(function (key) {
        var param = querystring[key];
        var values = param.multiValue ? param.multiValue : [param];
        values.forEach(function (v) {
            parts.push(v.value === "" ? key : key + "=" + v.value);
        });
    });
    return parts.length ? "?" + parts.join("&") : "";
}
