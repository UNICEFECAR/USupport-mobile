import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import Config from "react-native-config";

import { Backdrop, AppText, CachedImage } from "#components";

import { getMonthName, getTimeAsString } from "#utils";
import { localStorage } from "#services";

const { AMAZON_S3_BUCKET } = Config;

/**
 * ConfirmConsultation
 *
 * The ConfirmConsultation backdrop
 *
 * @return {jsx}
 */
export const ConfirmConsultation = ({
  isOpen,
  onClose,
  consultation,
  customMascotImage,
  customHeading,
  customDescription,
  customButtonLabel,
  ctaStyle,
}) => {
  const { t } = useTranslation("backdrops", {
    keyPrefix: "confirm-consultation",
  });
  const navigation = useNavigation();
  const [isArmenia, setIsArmenia] = useState(false);

  useEffect(() => {
    localStorage.getItem("country").then((country) => {
      setIsArmenia(country?.toUpperCase() === "AM");
    });
  }, []);

  const handleContinue = () => {
    onClose();
    navigation.navigate("TabNavigation", { screen: "Consultations" });
  };

  const { startDate, endDate } = consultation;

  const getMonthNameString = (date) => {
    let monthNameString = t(getMonthName(date).toLowerCase());
    return monthNameString;
  };

  return (
    <Backdrop
      isOpen={isOpen}
      onClose={onClose}
      ctaLabel={customButtonLabel || t("ctaLabel")}
      ctaHandleClick={handleContinue}
      ctaStyle={ctaStyle}
    >
      <View style={styles.contentContainer}>
        <CachedImage
          source={
            customMascotImage || {
              uri: `${AMAZON_S3_BUCKET}/mascot-happy-orange`,
            }
          }
          style={styles.image}
          resizeMode="contain"
        />
        <View style={styles.textContainer}>
          <AppText namedStyle="h3">{customHeading || t("heading")}</AppText>
          <AppText style={styles.text}>
            {customDescription ||
              t("text", {
                startDate: startDate.getDate(),
                month: getMonthNameString(startDate),
                year: startDate.getFullYear(),
                startTime: getTimeAsString(startDate),
                endTime: getTimeAsString(endDate),
              })}
          </AppText>
          {isArmenia && !customDescription && (
            <AppText style={styles.waitPolicyText}>
              {t("waitPolicyText")}
            </AppText>
          )}
        </View>
      </View>
    </Backdrop>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  textContainer: { width: "80%" },
  image: { width: 200, height: 159, marginBottom: 40 },
  text: { marginTop: 40 },
  waitPolicyText: { marginTop: 16 },
});
