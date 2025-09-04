import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import seasons from "../data/seasons-ja.json";

type Activity = {
  id: string;
  title: string;
  juken_skills: string[];
  month: number;
};
type MonthData = {
  month: number;
  title: string;
  highlights: string[];
  activities: Activity[];
};

export default function Home() {
  const now = new Date();
  const m = now.getMonth() + 1; // 1-12
  const months = (seasons as any).months as MonthData[];
  const monthData = months.find((x) => x.month === m) ?? months[0];

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "600" }}>{monthData.title}</Text>
      <Text style={{ opacity: 0.8 }}>
        季節のハイライト：{monthData.highlights.join("・")}
      </Text>

      <FlatList
        style={{ marginTop: 8 }}
        data={monthData.activities}
        keyExtractor={(it) => it.id}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              padding: 12,
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 12,
            }}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 18, fontWeight: "500" }}>{item.title}</Text>
            <Text style={{ opacity: 0.7, marginTop: 4 }} numberOfLines={2}>
              {item.juken_skills.join(" / ")}
            </Text>
          </TouchableOpacity>
        )}
      />

      <View style={{ flexDirection: "row", gap: 16, marginTop: 12 }}>
        <Link href="/" asChild>
          <Text style={{ textDecorationLine: "underline" }}>今月</Text>
        </Link>
        {/* 後で「月一覧」「お気に入り」などを追加 */}
      </View>
    </View>
  );
}
