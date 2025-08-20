import React from 'react';
import styled from 'styled-components';

const WeatherItemBlock = styled.div`
    border: 1px solid #ccc;
    padding: 20px;
    margin-bottom: 20px;
    border-radius: 8px;
    background-color: #f9f9f9;
`;

const Title = styled.h2`
    font-size: 24px;
    color: #333;
    margin-bottom: 10px;
`;

const InfoText = styled.p`
    font-size: 18px;
    color: #555;
    line-height: 1.6;
`;

const PdItemBusanWt = ({ article }) => {
    // article prop에 어떤 데이터가 넘어오는지 확인하기 위한 디버깅 코드
    console.log('Received article:', article);

    // article이 undefined인 경우를 대비하여 방어 코드 추가
    if (!article) {
        return <WeatherItemBlock>데이터가 없습니다.</WeatherItemBlock>;
    }

    return (
        <WeatherItemBlock>
            <Title>{article.locationName}</Title>
            <InfoText>기온: {article.temp} °C</InfoText>
            <InfoText>습도: {article.humidity} %</InfoText>
            <InfoText>풍속: {article.windSpeed} m/s</InfoText>
        </WeatherItemBlock>
    );
};

export default PdItemBusanWt;