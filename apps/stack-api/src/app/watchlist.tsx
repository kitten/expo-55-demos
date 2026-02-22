import { Stack, Color } from 'expo-router';
import { useState } from 'react';

export default function WatchlistPage() {
  const [editing, setEditing] = useState(false);

  return (
    <>
      <Stack.Screen.Title>Watchlist</Stack.Screen.Title>

      {editing ? (
        <Stack.Toolbar placement="right" key="right">
          <Stack.Toolbar.Menu icon="highlighter.badge.ellipsis">
            <Stack.Toolbar.Menu inline palette>
              <Stack.Toolbar.MenuAction
                icon="arrow.uturn.backward"
                children="Undo"
              />
              <Stack.Toolbar.MenuAction
                icon="arrow.uturn.right"
                children="Redo"
              />
              <Stack.Toolbar.MenuAction
                icon="xmark"
                children="Cancel"
              />
            </Stack.Toolbar.Menu>
            <Stack.Toolbar.Menu inline>
              <Stack.Toolbar.MenuAction
                icon="arrow.trianglehead.counterclockwise.icloud"
                children="Sync"
                subtitle="Sync from iCloud"
              />
            </Stack.Toolbar.Menu>
          </Stack.Toolbar.Menu>

          <Stack.Toolbar.Button
            icon="checkmark"
            separateBackground
            variant="done"
            onPress={() => setEditing(false)}
          />
        </Stack.Toolbar>
      ) : (
        <Stack.Toolbar placement="right" key="right">
          <Stack.Toolbar.Button
            icon="square.grid.2x2"
            separateBackground
            onPress={() => setEditing(true)}
          />

          <Stack.Toolbar.Menu>
            <Stack.Toolbar.Icon sf="ellipsis" />
            <Stack.Toolbar.Label>Options</Stack.Toolbar.Label>
            <Stack.Toolbar.MenuAction
              icon="sparkles"
              subtitle="Add random movies"
              children="Suggest"
            />
            <Stack.Toolbar.MenuAction
              icon="checklist.checked"
              children="Watched"
              subtitle="Mark all as watched"
              destructive
            />
            <Stack.Toolbar.Menu inline>
              <Stack.Toolbar.MenuAction
                icon="eye.fill"
                children="Hide Watched"
                isOn
              />
            </Stack.Toolbar.Menu>
            <Stack.Toolbar.Menu inline>
              <Stack.Toolbar.Menu
                title="Share"
                icon="square.and.arrow.up"
              >
                <Stack.Toolbar.MenuAction icon="message">
                  Send Message
                </Stack.Toolbar.MenuAction>
                <Stack.Toolbar.MenuAction icon="mail">
                  Send Email
                </Stack.Toolbar.MenuAction>
                <Stack.Toolbar.MenuAction icon="clipboard">
                  Copy to clipboard
                </Stack.Toolbar.MenuAction>
              </Stack.Toolbar.Menu>
            </Stack.Toolbar.Menu>
          </Stack.Toolbar.Menu>
        </Stack.Toolbar>
      )}
    </>
  );
}
