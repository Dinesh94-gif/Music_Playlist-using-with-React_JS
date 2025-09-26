import styled from 'styled-components'

export const BgContainer = styled.div`
  background-color: #152850;
  min-height: 100vh;
`

export const ArtistBg = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/music-playlist/music-playlist-Edsheeran-bg.png');
  background-size: cover;
  height: 450px;
  padding-left: 100px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
`

export const ArtistName = styled.h1`
  color: #ffffff;
  font-size: 42px;
  font-family: 'Roboto';
  font-weight: bold;
`

export const ArtistInfo = styled.p`
  color: #ffffff;
  font-size: 32px;
  font-family: 'Roboto';
  font-weight: 400;
`

export const PlayListContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-left: 50px;
  margin-right: 50px;
`

export const PlayListHeading = styled.h1`
  color: #ffffff;
  font-size: 32px;
  font-family: 'Roboto';
  font-weight: bold;
`

export const SearchInput = styled.input`
  background-color: transparent;
  color: #cbd5e1;
  height: 30px;
  width: 18%;
  border: 1px solid #ffffff;
  border-radius: 5px;
  padding-left: 15px;
  outline: none;
  cursor: pointer;
`

export const MusicList = styled.ul`
  padding: 0;
  margin-left: 50px;
  margin-right: 50px;
`

export const EmptyContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const NoTrackItem = styled.p`
  color: #ffffff;
  font-size: 32px;
  font-family: 'Roboto';
  font-weight: bold;
`
