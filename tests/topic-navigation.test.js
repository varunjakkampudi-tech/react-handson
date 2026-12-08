import assert from "node:assert/strict";
import test from "node:test";
import { resolveTopicId } from "../src/topic-navigation.js";

const topicIds = ["jsx", "forms", "react-router"];

test("known topic links select exactly their registered lesson", () => {
  for (const topicId of topicIds) {
    assert.equal(resolveTopicId(`#${topicId}`, topicIds), topicId);
  }
});

test("empty, obsolete, and malformed hashes select the first topic", () => {
  for (const hash of ["", "#", "#obsolete", "#%", "forms", "#forms?extra=1"]) {
    assert.equal(resolveTopicId(hash, topicIds), "jsx");
  }
});
