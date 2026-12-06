
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

raw_data = pd.read_csv("Final_data.csv")

data = raw_data[["title", "final_label"]].dropna()

data = data.drop_duplicates(subset=["title"], keep="first")


train_df, test_df = train_test_split(
    data,
    test_size=0.2,
    random_state=43,
    stratify=data["final_label"]
)

vectorizer = TfidfVectorizer()

X_train = vectorizer.fit_transform(train_df["title"])
X_test = vectorizer.transform(test_df["title"])

Y_train = train_df["final_label"]
Y_test = test_df["final_label"]

lg = LogisticRegression(max_iter=1000)
lg.fit(X_train, Y_train)

y_pred = lg.predict(X_test)
probabilities = lg.predict_proba(X_test)


print("Accuracy:", accuracy_score(Y_test, y_pred))
print("\nClassification Report:")
print(classification_report(Y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(Y_test, y_pred))

# Inspect predictions
results = pd.DataFrame({
    "title": test_df["title"].values,
    "actual": Y_test.values,
    "predicted": y_pred,
    "clickbait_probability": probabilities[:, 1]
})

print("\nSample Predictions:")
print(results.head(10).to_string(index=False))
import json
model_data = {
    "vocabulary": vectorizer.vocabulary_,
    "idf": vectorizer.idf_.tolist(),
    "coefficients": lg.coef_[0].tolist(),
    "intercept": float(lg.intercept_[0])
}

with open("clickskip_model.json", "w", encoding="utf-8") as file:
    json.dump(model_data, file)

print("\nModel exported successfully!")
test_title = ["StatQuest: Logistic Regression"]

test_vector = vectorizer.transform(test_title)

probability = lg.predict_proba(test_vector)[0][1] * 100

print("Python clickbait probability:", probability)
