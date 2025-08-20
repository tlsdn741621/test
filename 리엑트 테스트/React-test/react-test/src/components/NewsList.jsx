import axios from 'axios';
import styled from 'styled-components';
import convert from 'xml-js'; // xml-js 라이브러리 추가
import NewsItem from './NewsItem';
import usePromise from '../lib/usePromise.jsx';
import PdItemBusan from './PdItemBusan.jsx';
import PdItemBusanFtv from './PdItemBusanFtv.jsx';
import PdItemBusanPrk from './PdItemBusanPrk.jsx';
import PdItemBusanWt from './PdItemBusanWt.jsx';

const NewsListBlock = styled.div`
    box-sizing: border-box;
    padding-bottom: 3rem;
    width: 768px;
    margin: 0 auto;
    margin-top: 2rem;
    @media screen and (max-width: 768px) {
        width: 100%;
        padding-left: 1rem;
        padding-right: 1rem;
    }
`;

const NewsList = ({ category }) => {

    const getWeatherData = () => {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const base_date = `${year}${month}${day}`;

        let hours = date.getHours();
        const minutes = date.getMinutes();

        if (minutes < 10) {
            hours = hours - 1;
        }

        const base_time = String(hours).padStart(2, '0') + '00';

        const locations = [
            { name: '부산시청', nx: 98, ny: 76 },
            { name: '해운대구', nx: 98, ny: 78 },
            { name: '남포동', nx: 97, ny: 74 },
        ];

        const apiPromises = locations.map(loc =>
            axios.get(
                `http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst?serviceKey=%2BVz%2FW9sXamaWikO6gKGJaBFtdw0Zq%2FK8TH9P12TYaZFD2y3eKjyZWfcqP5Wvl9KDMUc5JHyQFwyxGZd6%2B8kfZg%3D%3D&numOfRows=100&pageNo=1&resultType=json&base_date=${base_date}&base_time=${base_time}&nx=${loc.nx}&ny=${loc.ny}`,
                { responseType: 'text' } // XML을 받을 준비
            )
        );

        return Promise.all(apiPromises).then(responses => {
            const combinedData = responses.map((response, index) => {
                const isJson = response.headers['content-type'].includes('application/json');
                let item;

                if (isJson) {
                    item = response.data?.response?.body?.items?.item || [];
                } else {
                    //XML인 경우, JSON으로 변환하여 파싱
                    const xmlToJson = convert.xml2json(response.data, { compact: true, spaces: 4 });
                    const dataObj = JSON.parse(xmlToJson);
                    item = dataObj.response.body.items.item || [];
                }

                const locationName = locations[index].name;
                const weatherData = {};

                const itemsArray = Array.isArray(item) ? item : [item];

                itemsArray.forEach(d => {
                    // ⭐ XML과 JSON에 맞춰 값 추출
                    const category = d.category._text || d.category;
                    const value = d.obsrValue._text || d.obsrValue;

                    if (category === 'T1H') weatherData.temp = value;
                    if (category === 'REH') weatherData.humidity = value;
                    if (category === 'WSD') weatherData.windSpeed = value;
                });

                return { ...weatherData, locationName };
            });

            return { data: { weatherList: combinedData } };
        });
    };

    const sendData = () => {
        const query = category === 'all' ? '' : `&category=${category}`;
        console.log(`category 1 : ${category}`);
        if (category === 'busanAtt') {
            return axios.get(
                `https://apis.data.go.kr/6260000/AttractionService/getAttractionKr?serviceKey=%2BVz%2FW9sXamaWikO6gKGJaBFtdw0Zq%2FK8TH9P12TYaZFD2y3eKjyZWfcqP5Wvl9KDMUc5JHyQFwyxGZd6%2B8kfZg%3D%3D&numOfRows=100&pageNo=1&resultType=json`,
            );
        } else if (category === 'busanPrk') {
            return axios.get(
                `http://apis.data.go.kr/6260000/BusanPblcPrkngInfoService/getPblcPrkngInfo?serviceKey=%2BVz%2FW9sXamaWikO6gKGJaBFtdw0Zq%2FK8TH9P12TYaZFD2y3eKjyZWfcqP5Wvl9KDMUc5JHyQFwyxGZd6%2B8kfZg%3D%3D&numOfRows=10&pageNo=1&resultType=json`,
            );
        } else if (category === 'busanFtv') {
            return axios.get(
                `http://apis.data.go.kr/6260000/FestivalService/getFestivalKr?serviceKey=%2BVz%2FW9sXamaWikO6gKGJaBFtdw0Zq%2FK8TH9P12TYaZFD2y3eKjyZWfcqP5Wvl9KDMUc5JHyQFwyxGZd6%2B8kfZg%3D%3D&pageNo=1&numOfRows=10&resultType=json`,
            );
        } else if (category === 'busanWt') {
            return getWeatherData(); //날씨 API는 별도 함수 호출
        } else {
            return axios.get(
                `https://newsapi.org/v2/top-headlines?country=us${query}&apiKey=bef6a1cd4c84437dbb2ef3a7899843bb`,
            );
        }
    };

    const [loading, response, error] = usePromise(sendData, [category]);

    if (loading) {
        return <NewsListBlock>대기중입니다.</NewsListBlock>;
    }
    if (!response) {
        return null;
    }
    if (error) {
        return <NewsListBlock>에러 발생</NewsListBlock>;
    }

    let data = [];
    if (category === 'busanAtt') {
        const item = response.data?.getAttractionKr?.item;
        data = Array.isArray(item) ? item : (item ? [item] : []);
    } else if (category === 'busanPrk') {
        const item = response.data?.response?.body?.items?.item;
        data = Array.isArray(item) ? item : (item ? [item] : []);
    } else if (category === 'busanFtv') {
        const item = response.data?.getFestivalKr?.item;
        data = Array.isArray(item) ? item : (item ? [item] : []);
    } else if (category === 'busanWt') {
        const item = response.data?.weatherList;
        data = item;
    } else {
        data = response.data.articles || [];
    }

    if (data.length === 0) {
        return <NewsListBlock>데이터가 존재하지 않습니다.</NewsListBlock>;
    }

    return (
        <NewsListBlock>
            {category === 'busanAtt'
                ? data.map((article, index) => <PdItemBusan key={index} article={article}/>)
                : category === 'busanPrk'
                    ? data.map((article, index) => <PdItemBusanPrk key={index} article={article}/>)
                    : category === 'busanFtv'
                        ? data.map((article, index) => <PdItemBusanFtv key={index} article={article}/>)
                        : category === 'busanWt'
                            ? data.map((article, index) => <PdItemBusanWt key={index} article={article}/>)
                            : data.map((article) => <NewsItem key={article.url} article={article}/>)}
        </NewsListBlock>
    );
};

export default NewsList;