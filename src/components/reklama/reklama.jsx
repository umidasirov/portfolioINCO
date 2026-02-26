import { useEffect } from "react";
import "./YandexAd.css"; // maxsus styling fayl

const YandexAd = () => {
  useEffect(() => {
    if (window.yaContextCb) {
      window.yaContextCb.push(() => {
        window.Ya.Context.AdvManager.render({
          blockId: "R-A-16112764-1", // Sizning reklamangiz ID'si
          renderTo: "yandex_rtb_R-A-16112764-1"
        });
      });
    }
  }, []);

  return (
    <div className="ad-wrapper">
      <div className="ad-title">Reklama</div>
      <div id="yandex_rtb_R-A-16112764-1" className="ad-box"></div>
    </div>
  );
};

export default YandexAd;
