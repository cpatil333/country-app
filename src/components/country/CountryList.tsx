import { useEffect, useState } from "react";
import { type Country } from "../../type/country.type";
import { api } from "../../api/apiCountry";
import CountryCard from "./CountryCard";

export const CountryList = () => {
  const [countryData, setCountryData] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const fetchCountry = async () => {
    try {
      setLoading(true);
      const response = await api.get(
        "/all?fields=name,flags,population,region,capital",
      );
      const data = await response.data;
      setCountryData(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountry();
  }, []);

  if (loading) <p>Loading...</p>;

  return (
    <div>
      <CountryCard items={countryData} />
    </div>
  );
};
