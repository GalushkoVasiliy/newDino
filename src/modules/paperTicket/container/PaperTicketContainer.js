import React, { Component } from 'react';
import { SafeAreaView, StyleSheet, ScrollView, View } from 'react-native';

import { connect } from 'react-redux';
import { getAsset } from 'resources/assets/assets';
import PaperTicketHeader from '../components/PaperTicketHeader';
import PaperTicketItem from '../components/PaperTicketItem';
import PaperTicketDetailsInformation from '../components/PaperTicketDetailsInformation';
import PaperTicketPromotion from '../components/PaperTicketPromotion';
import { apiGetDigitalTicketPaperById } from '../PaperTicketActions';
import { getItemEntityId } from '../../digitalTicket/DigitalTicketActions';
import { Loading } from '../../../components';
import PaperTicketManager from '../PaperTicketManager';
import { getCodeQr } from '../../shopHome/ShopHomeActions';
import PaperTicketPaymentDetails from '../components/PaperTicketPaymentDetails';
import { Style } from '../../../resources/styles';
import PaperTicketBackPaper from '../components/PaperTicketBackPaper';
import { PaperTicketParticipations } from '../components/PaperTicketParticipations';

class PaperTicketContainer extends Component {
  state = {
    assets: getAsset(),
  };

  /** PRIVATE METHODS **/
  _apiGetPaperTicketById = () => {
    const { selectShop } = this.props;
    const entityId = getItemEntityId(selectShop);
    this.props.apiGetDigitalTicketPaperById(entityId);
  };

  renderHeaderTicket() {
    const { dataPaperTickets, imagesBaseHost } = this.props;
    const cif = PaperTicketManager.getCif(dataPaperTickets);
    const corporateName = PaperTicketManager.getCorporateName(dataPaperTickets);
    const shopCode = PaperTicketManager.getShopCode(dataPaperTickets);
    const shopName = PaperTicketManager.getShopName(dataPaperTickets);
    const phone = PaperTicketManager.getShopPhone(dataPaperTickets);
    const document = PaperTicketManager.getTicketId(dataPaperTickets);
    const seller = PaperTicketManager.getOperatorId(dataPaperTickets);
    const date = PaperTicketManager.getPurchaseDate(dataPaperTickets);
    const hours = PaperTicketManager.getPurchaseHour(dataPaperTickets);
    const logo = PaperTicketManager.getLogo(dataPaperTickets);

    return (
      <PaperTicketHeader
        address={shopCode + '-' + shopName}
        business={corporateName}
        cif={cif}
        code={shopCode}
        image={`${imagesBaseHost}${logo}`}
        phone={phone}
        document={document}
        seller={seller}
        date={date}
        hours={hours}
      />
    );
  }

  renderItemsTicket() {
    const { dataPaperTickets } = this.props;
    const items = PaperTicketManager.getItems(dataPaperTickets);
    const itemCount = PaperTicketManager.getItemCount(dataPaperTickets);
    const grandTotal = PaperTicketManager.getGrandTotal(dataPaperTickets);
    const exchangeAmount =
      PaperTicketManager.getExchangeAmount(dataPaperTickets);
    const paymentMethods =
      PaperTicketManager.getPaymentMethods(dataPaperTickets);
    const subtotal = PaperTicketManager.getSubtotal(dataPaperTickets);
    const discountAmount =
      PaperTicketManager.getDiscountAmount(dataPaperTickets);

    return (
      <PaperTicketItem
        items={items}
        itemCount={itemCount}
        grandTotal={grandTotal}
        exchangeAmount={exchangeAmount}
        paymentMethods={paymentMethods}
        subtotal={subtotal}
        discountAmount={discountAmount}
      />
    );
  }

  renderInformationTicket() {
    const { dataPaperTickets } = this.props;
    const afterPayText = PaperTicketManager.getAfterPayText(dataPaperTickets);
    const merchantType = PaperTicketManager.getMerchantType(dataPaperTickets);
    const fillText = PaperTicketManager.getBillText(dataPaperTickets);

    return (
      <PaperTicketDetailsInformation
        afterPayText={afterPayText}
        merchantType={merchantType}
        fillText={fillText}
      />
    );
  }

  renderPaymentDetails() {
    const { dataPaperTickets } = this.props;

    const paymentMethods =
      PaperTicketManager.getPaymentMethods(dataPaperTickets);

    return paymentMethods.map(item => {
      const paymentDetailTextBase64 = PaperTicketManager.getExtraDetails(item);
      const paymentDetailText = window.atob(paymentDetailTextBase64);

      if (paymentDetailTextBase64) {
        return (
          <View key={paymentDetailTextBase64} style={styles.paymentDetails}>
            <PaperTicketPaymentDetails name={paymentDetailText} />
          </View>
        );
      }
      return <View key={paymentDetailTextBase64} />;
    });
  }

  renderParticipationPromo = () => {
    const { dataPaperTickets } = this.props;

    if (
      dataPaperTickets?.participations?.length &&
      dataPaperTickets?.raffle_title &&
      dataPaperTickets?.anniversary_text
    ) {
      return (
        <PaperTicketParticipations
          participations={dataPaperTickets?.participations}
          title={dataPaperTickets?.raffle_title}
          promoText={dataPaperTickets?.anniversary_text}
          extraParticipations={dataPaperTickets?.extra_participations}
          grantedParticipations={dataPaperTickets?.granted_participations}
        />
      );
    }
    return <></>;
  };

  renderInformationPromotions() {
    const {
      dataPaperTickets,
      imagesBaseHost,
      imagesPaths,
      qrPaths,
      qrAccessToken,
    } = this.props;
    const { qr } = imagesPaths;
    const { tickets } = qrPaths;
    const bpText = PaperTicketManager.getBpData(dataPaperTickets);
    const documentText = PaperTicketManager.getDocumentText(dataPaperTickets);
    const promotions =
      PaperTicketManager.getAppliedPromotions(dataPaperTickets);
    const obtainedPromotions =
      PaperTicketManager.getObtainedPromotions(dataPaperTickets);
    const ticketTicketQr = PaperTicketManager.getTicketQr(dataPaperTickets);
    const qrImage = getCodeQr(imagesBaseHost, qr, tickets, ticketTicketQr);
    const specialText = PaperTicketManager.getSpecialText(dataPaperTickets);

    return (
      <PaperTicketPromotion
        bpText={bpText}
        documentText={documentText}
        promotions={promotions}
        image={`${qrImage}`}
        qrAccessToken={qrAccessToken}
        specialText={specialText}
        obtainedPromotions={obtainedPromotions}
      />
    );
  }

  //getBackLegalText

  renderBackLegalText() {
    const { dataPaperTickets } = this.props;
    const backLegalText = PaperTicketManager.getBackLegalText(dataPaperTickets);

    return <PaperTicketBackPaper text={backLegalText} />;
  }

  renderContent() {
    const { isLoading } = this.props;
    if (isLoading) {
      return (
        <View style={styles.container}>
          <Loading transparent={true} visible={true} />
        </View>
      );
    }
    return (
      <ScrollView style={styles.container}>
        {this.renderHeaderTicket()}
        {this.renderItemsTicket()}
        {this.renderInformationTicket()}
        {this.renderInformationPromotions()}
        {this.renderParticipationPromo()}
        {this.renderBackLegalText()}
      </ScrollView>
    );
  }

  /* COMPONENT METHODS */
  componentDidMount() {
    this._apiGetPaperTicketById();
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        {this.renderContent()}
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerList: {
    flex: 0.85,
  },
  paymentDetails: {
    marginTop: Style.PADDING,
    marginBottom: 0,
    paddingBottom: 0,
  },
});

const mapStateToProps = ({
  AppReducer,
  DigitalTicketReducer,
  PaperTicketReducer,
}) => {
  const {
    imagesBaseHost,
    imagesPaths,
    qrPaths,
    qrAccessToken,
    anniversary2020: { is_active, title },
  } = AppReducer;
  const { selectShop } = DigitalTicketReducer;
  const { isLoading, dataPaperTickets } = PaperTicketReducer;
  return {
    imagesBaseHost,
    imagesPaths,
    qrPaths,
    qrAccessToken,
    selectShop,
    isLoading,
    dataPaperTickets,
    isAnniversaryActive: is_active,
    anniversaryTitle: title,
  };
};

const mapStateToPropsAction = {
  apiGetDigitalTicketPaperById,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(PaperTicketContainer);
