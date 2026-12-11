import { isNil, reject } from 'ramda';

import { makeCall } from '../fn';
import { ENDPOINTS } from '../config';
import { buildPhoneUrl, buildTelegramUrl, buildViberUrl, buildWhatsAppUrl } from '../normalize/schemas/agencySchema';

const parseOfficePhone = ({ number, viber, whatsapp }) => ({
    number,
    viber,
    whatsapp,
    phoneUrl:    buildPhoneUrl(number),
    viberUrl:    buildViberUrl(number, viber),
    whatsappUrl: buildWhatsAppUrl(number, whatsapp),
});

const parseOffice = (office) => ({
    ...office,
    phones:      office.phones.map(parseOfficePhone),
    telegramUrl: buildTelegramUrl(office.telegram),
});

const parseAd = (ad) => ({
    ...ad,
    offices: ad.offices.map(parseOffice),
});

export async function getAgencyAds ({ product, marketId, operatorId, cityId, hotelId, price, currency, promo, lang }) {
    const { ads, cities } = await makeCall({
        endpoint: ENDPOINTS.agencyAds,
        query:    reject(isNil, {
            product,
            marketId,
            operatorId,
            cityId,
            hotelId,
            price,
            currency,
            promo: isNil(promo) ? undefined : Number(promo),
            lang,
        }),
    });

    return {
        ads: ads.map(parseAd),
        cities,
    };
}
