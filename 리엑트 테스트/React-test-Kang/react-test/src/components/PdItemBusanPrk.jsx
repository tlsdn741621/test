import React from 'react';
import styled from 'styled-components';

const NewsItemBlock = styled.div`
    box-sizing: border-box;
    border: 1px solid black;
    padding-bottom: 3rem;
    width: 768px;
    margin: 0 auto;
    margin-top: 2rem;
    
    display: flex;
    flex-direction: column;
    align-items: center;

    // 내용
    .contents {
        h2 {
            margin: 0;
            a {
                color: black;
            }
        }
        p {
            margin: 0;
            line-height: 1.5;
            margin-top: 0.5rem;
            white-space: normal;
        }
    }

    // 아이템 서로 간의 간격 조절
    & + & {
        margin-top: 3rem;
    }
`;

const PdItemBusanPrk = ({ article }) => {
    // 공영주차장 API 데이터 필드
    const { pkNam, jibunAddr, pkCnt, tponNum } = article;

    const phoneNumToDisplay = tponNum === '-' ? '전화번호 정보 없음' : tponNum;

    return (
        <NewsItemBlock>
            <div className="contents">
                <h2>{pkNam}</h2>
                <p>주소: {jibunAddr}</p>
                <p>주차구획수: {pkCnt}면</p>
                <p>전화번호: {phoneNumToDisplay}</p>
            </div>
        </NewsItemBlock>
    );
};

export default PdItemBusanPrk;