import React from 'react';
import styled from 'styled-components';

const NewsItemBlock = styled.div`
    display: flex;

    //썸네일 이미지
    .thumbnail {
        margin-right: 1rem;
        img {
            display: block;
            width: 160px;
            height: 160px;
            object-fit: cover;
        }
    }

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

    // 아이템 서로 간의 간격 조절,
    & + & {
        margin-top: 3rem;
    }
`;

const PdItemBusanFtv = ({ article }) => {
    // 공공데이터 추가 작업 - API 문서의 필드 이름 사용
    const { MAIN_TITLE, ADDR1, ITEMCNTNTS, MAIN_IMG_THUMB, HOMEPAGE_URL } =
        article;
    return (
        <NewsItemBlock>
            {/* 썸네일 이미지가 있는 경우에만 렌더링 */}
            {MAIN_IMG_THUMB && (
                <div className="thumbnail">
                    <a href={HOMEPAGE_URL} target="_blank" rel="noopener noreferrer">
                        <img src={MAIN_IMG_THUMB} alt="thumbnail" />
                    </a>
                </div>
            )}
            <div className="contents">
                {/* 축제 제목 */}
                <h2>제목 : {MAIN_TITLE}</h2>
                <p>소개 : {ITEMCNTNTS}</p>
                <p>주소 : {ADDR1}</p>
            </div>
        </NewsItemBlock>
    );
};

export default PdItemBusanFtv;