import React, { Component } from 'react';
import {FlatList, Keyboard, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';

// Actions
import {
  apiGetWishLists,
  apiPostWishListCreate,
  addToList,
  getWishListId,
  getWishListName,
  setListState,
  NEW_LIST_ID
} from 'modules/myAccount/lists/ListsActions';

// Components
import {CheckBoxItem} from 'components';
import NewListForm from '../components/NewListForm';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


class ListSelectContainer extends Component {

  state = {
    listSelected: ''
  };

  componentDidMount() {
    this._apiGetWishLists();
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderHeader()}
        {this.renderContent()}
        {this.renderButton()}
      </View>
    );
  }

  renderButton() {
    const { isLoadingList } = this.props;
    return (
      <Button
        title={!isLoadingList ? strings('button.add') : ''}
        containerViewStyle={Buttons.containerButtonAllWidth}
        buttonStyle={ Buttons.buttonPrimary }
        textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
        color={Color.white}
        loading={isLoadingList}
        onPress={() => !isLoadingList ? this._handleFormSubmit() : null}
      />
    );
  }

  renderCheckBox(title, listId) {
    return (
      <CheckBoxItem
        textStyle={ [Texts.textNormal, Texts.textColorGray] }
        text={title}
        checkedIcon={'circle'}
        uncheckedIcon={'circle-o'}
        value={this.state.listSelected === listId}
        onPress={() => this._onPressCheckBoxItem(listId)}
      />
    );
  }

  renderContent() {
    const { dataList } = this.props;

    // No lists
    if (dataList && dataList.length === 0) {
      return (
        <View>
          <Text style={ [Texts.textNormal, Texts.textColorGray] }>
            {strings('lists.putNameToYourList')}
          </Text>
          {this.renderForm()}
        </View>
      );
    }

    return (
      <View style={styles.containerFlatList}>
        <Text style={ [Texts.textNormal, Texts.textColorGray] }>
          {strings('lists.selectList')}
        </Text>
        <FlatList
          extraData={this.state}
          data={dataList}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item, index }) => this._renderItem(item, index) }
          // ListEmptyComponent={this._emptyList}
        />
        {this.renderCheckBox(strings('lists.createNewList'), NEW_LIST_ID)}
        {this.renderForm()}
      </View>
    )
  }

  renderForm() {
    const { dataList } = this.props;
    if (dataList && dataList.length > 0 && this.state.listSelected !== NEW_LIST_ID) {
      return null;
    }

    const { error, isLoadingList, listName } = this.props;
    return (
      <NewListForm
        containerStyle={{ width: '100%'}}
        listNameValue={listName}
        error={error}
        isLoading={isLoadingList}
        onSubmit={() => {}}
        onValueChange={this._handleValueChange}
        translation={this._loadFormTranslation()}
      />
    );
  }

  renderHeader() {
    return (
      <View style={styles.containerTitle}>
        <Text style={ [Texts.titleBig, Texts.textColorPrimary] }>
          {strings('title.listSelect')}
        </Text>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _addToList = () => {
    this.props.addToList(this.props, this.state.listSelected);
  };

  _apiGetWishLists = () => {
    this.props.apiGetWishLists(this.props);
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this._addToList();
  };

  _handleValueChange = (prop, value) => {
    this.props.setListState({ prop, value });
  };

  _loadFormTranslation() {
    return {
      placeholder: strings('placeholder.listName'),
      button:      strings('button.createList')
    };
  };

  _onPressCheckBoxItem = (listId) => {
    this.setState({ listSelected: listId });
  };

  _renderItem = (item) => {
    const listId   = getWishListId(item);
    const listName = getWishListName(item);

    return (
      <View>
        {this.renderCheckBox(listName, listId)}
      </View>
    );
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Style.PADDING
  },
  containerFlatList: {
    paddingBottom: Style.PADDING
  },
  containerTitle: {
    marginBottom: Style.PADDING
  }
});

const mapStateToProps = ({ ListsReducer, UserReducer }) => {
  const { dataList, error, isLoadingList, listName, listSelected } = ListsReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    dataList, error, isLoadingList, listName, listSelected,
    accessToken, storeCode
  };
};

const mapStateToPropsActions = {
  apiGetWishLists,
  apiPostWishListCreate,
  addToList,
  setListState
};

export default connect(mapStateToProps, mapStateToPropsActions)(ListSelectContainer);
