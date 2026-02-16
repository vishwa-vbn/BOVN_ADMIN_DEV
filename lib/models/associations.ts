import {Partner} from './partner';
import Activity from './activity';

export function defineAssociations() {
  Partner.hasMany(Activity, {
    foreignKey: 'partnerId',
    as: 'activities',
    onDelete: 'CASCADE',
  });

  Activity.belongsTo(Partner, {
    foreignKey: 'partnerId',
    as: 'partner',
  });

}