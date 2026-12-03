# Rooms

## Global Variables

| GameMaker Language | TypeScript |
| - | - |
| `room_exists` | `gamemaker_room_exists` |
| `room_add()` | `RoomManager.createRoom()` |
| `room_duplicate` | `` |
| `room_assign` | `` |
| `room_goto`<br>`room_goto_previous`<br>`room_goto_next` | `RoomManager.gotoRoom()` |
| `room_restart` | `` |
| `room` | `GameObject#room`<br>`RoomManager.currentRoom` |
| `room_next(room)` | `RoomAssetRegistry.lookup(room_next)` |
| `room_previous(room)` | `RoomAssetRegistry.lookup(room_previous)` |
| `room_first` | `RoomAssetRegistry.lookup(room_first)` |
| `room_last` | `RoomAssetRegistry.lookup(room_last)` |
| `room_instance_add` | `` |
| `room_instance_clear` | `` |
| `room_get_name` | `RoomInstance#name` |
| `room_get_info` | `` |
| `room_width` `room_height` `room_set_width` `room_set_height` | `.get_x_dimension` `gamemaker_room_get_y_dimension` `.get_y_dimension` `gamemaker_room_set_dimensions` `.set_dimensions` |
| `room_persistent` `room_set_persistent` | `RoomInstance#isPersistent` |
| `room_set_view_enabled` | `` |
| `room_get_viewport`<br>`room_set_viewport` | `gamemaker_room_get_viewport` `.get_viewport` `gamemaker_room_set_viewport` `.set_viewport` | `` |
| `room_get_camera`<br>`room_set_camera` | `gamemaker_room_get_camera` `.get_camera` `gamemaker_room_set_camera` `. set_camera` | `` |