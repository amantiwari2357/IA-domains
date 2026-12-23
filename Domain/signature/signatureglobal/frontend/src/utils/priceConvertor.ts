export const amountConvertor = (amount: number | string) => {
    const price = Number(amount);
    if (price >= 10000000) {
        return (price / 10000000).toFixed(2) + " Cr";
    } else if (price >= 100000) {
        return (price / 100000).toFixed(2) + " Lacs";
    }else if (price >= 1000) {
        return (price / 1000).toFixed(2) + " K";
    } else {
        return price.toFixed(2);
    }
}