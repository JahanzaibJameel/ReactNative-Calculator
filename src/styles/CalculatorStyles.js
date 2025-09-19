import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const CalculatorStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'flex-end',
    padding: wp('4%'),
  },
  displayContainer: {
    padding: wp('4%'),
    alignItems: 'flex-end',
    marginBottom: hp('2%'),
  },
  previousValue: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: hp('2.5%'),
    marginBottom: hp('1%'),
  },
  currentValue: {
    color: '#fff',
    fontSize: hp('6%'),
    fontWeight: '300',
  },
  buttonsContainer: {
    marginBottom: hp('2%'),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    width: wp('20%'),
    height: wp('20%'),
    borderRadius: wp('10%'),
    justifyContent: 'center',
    alignItems: 'center',
    margin: wp('1.5%'),
  },
  buttonText: {
    fontSize: hp('3.5%'),
    fontWeight: '400',
  },
  buttonDouble: {
    flex: 2,
    alignItems: 'flex-start',
    paddingLeft: wp('6%'),
  },
  specialButton: {
    backgroundColor: '#a5a5a5',
  },
  specialButtonText: {
    color: '#000',
  },
  operatorButton: {
    backgroundColor: '#f1a33c',
  },
  operatorButtonText: {
    color: '#fff',
  },
  numberButton: {
    backgroundColor: '#333',
  },
  numberButtonText: {
    color: '#fff',
  },
});
