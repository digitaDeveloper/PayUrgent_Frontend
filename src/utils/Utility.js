export function getUserLocation() {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          resolve({ latitude, longitude, accuracy: position.coords.accuracy });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    } else {
      reject(new Error("Geolocation is not supported by this browser."));
    }
  });
}

getUserLocation().then((res) => {
  console.log(res);
});

export function filterOperaterByAmount(categories, cat_id, amount) {
  const category = categories.filter((a) => a.id == cat_id);
  const op = category[0].operators.filter(
    (a) =>
      amount > Number(a.amountMinRange) && amount <= Number(a.amountMaxRange)
  );
  return op[0]?.operatorCode;
}

export function generateAddress(data) {
  const address = data.response.data.address;
  const addressArray = [
    address?.house,
    address?.street,
    address?.subdist,
    address?.vtc,
    address?.po,
    address?.dist,
    address?.state,
    address?.country,
  ];

  const formattedAddress = addressArray.filter((field) => field).join(", ");

  return formattedAddress;
}

export const validateAadhar = (aadharNumber) => {
  if (!/^\d{12}$/.test(aadharNumber)) {
    return false;
  } else {
    return true;
  }
};

export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const maskAadhaar = (aadhaarNo) => {
  if (!aadhaarNo) return "";
  const lastFour = aadhaarNo.slice(-4);
  return `XXXX-XXXX-${lastFour}`;
};
