import React, { Fragment, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { strings } from '../../../../resources/locales/i18n';
import { scratchTitleByPrizeRedeemed } from '../../utils';
import { DinoSelect, DinoSpacer, DinoText } from '../../../../components';
import { ValueByFilter, actionByFilter, filters } from './filter';
import Color from '../../../../resources/values/Color';
import { ScratchItem, ScratchType } from './ScratchListItem';

export function ScratchesItemsList(props) {
  const {
    scratchedParticipations,
    inRaffleText,
    notInRaffleText,
    associateToRaffleButton,
    finalRaffleText,
  } = props;

  const [filteredData, setFilteredData] = useState({
    currentFilter: {
      value: ValueByFilter.ALL_PARTICIPATIONS,
      label: strings('scratchesList.filters.allParticipations'),
    },
    participations: scratchedParticipations,
  });

  return (
    <Fragment>
      <DinoSpacer size={1} />
      <DinoSelect
        label={strings('scratchesList.selectLabel')}
        data={filters}
        textColor={Color.primaryText}
        onSelect={item => {
          setFilteredData({
            currentFilter: item,
            participations: actionByFilter[item?.value](
              scratchedParticipations,
            ),
          });
        }}
        value={filteredData.currentFilter}
      />
      <View style={styles.listItemsContaier}>
        {filteredData.participations?.length ? (
          filteredData.participations?.map(participation => (
            <ScratchItem
              key={participation?.participation_id}
              title={scratchTitleByPrizeRedeemed(
                participation?.has_prize,
                participation?.redeemed_prize,
              )}
              raffleText={
                participation?.associated_raffle
                  ? inRaffleText
                  : notInRaffleText
              }
              type={
                participation?.associated_raffle
                  ? ScratchType.IN_RAFFLE
                  : ScratchType.NOT_IN_RAFFLE
              }
              code={participation?.participation_id}
              weeklyRaffle={participation?.week_title}
              finalRaffle={finalRaffleText}
              date={participation?.participation_date}
              isInRaffle={participation?.associated_raffle}
              associateToRaffleText={associateToRaffleButton}
            />
          ))
        ) : (
          <View style={styles.emptyParticipations}>
            <DinoSpacer />
            <DinoText center size="h4" color={Color.primary}>
              {strings('scratchesList.emptyFilteredParticipations')}
            </DinoText>
          </View>
        )}
      </View>
    </Fragment>
  );
}
const styles = StyleSheet.create({
  scrollStyle: {
    flexGrow: 1,
    width: '100%',
    alignItems: 'center',
  },
  emptyParticipations: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listItemsContaier: {
    alignItems: 'center',
  },
});

const mapStateToProps =
  state =>
  ({ ScratchesReducer, AppReducer }) => {
    const { scratchedParticipations, filteredParticipations, currentFilter } =
      ScratchesReducer;

    const {
      anniversary2020: {
        text_card_not_raffle,
        text_card_raffle,
        text_boton,
        final_promotion_title,
      },
    } = AppReducer;
    return {
      scratchedParticipations,
      filteredParticipations,
      currentFilter,
      inRaffleText: text_card_raffle,
      notInRaffleText: text_card_not_raffle,
      associateToRaffleButton: text_boton,
      finalRaffleText: final_promotion_title,
    };
  };

export default connect(mapStateToProps)(ScratchesItemsList);
