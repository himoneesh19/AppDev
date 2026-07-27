import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import { TaskBadge } from "../TaskBadge";

describe("TaskBadge Component", () => {
  it("renders the label correctly", async () => {
    const { getByText } = await render(
      <TaskBadge label="Urgent Task" onPress={() => {}} />,
    );

    expect(getByText("Urgent Task")).toBeTruthy();
  });

  it("triggers the onPress callback when tapped", async () => {
    const handlePressMock = jest.fn();
    const { getByTestId } = await render(
      <TaskBadge label="Urgent Task" onPress={handlePressMock} />,
    );

    const button = getByTestId("task-badge-button");
    fireEvent.press(button);

    expect(handlePressMock).toHaveBeenCalledTimes(1);
  });
});
