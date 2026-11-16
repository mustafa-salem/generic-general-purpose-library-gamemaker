# [Built-In Instance Variables](https://manual.gamemaker.io/monthly/en/GameMaker_Language/GML_Reference/Asset_Management/Instances/Instance_Variables/Instance_Variables.htm)

## General Variables
| GameMaker Language | TypeScript |
| - | - |
| `id` | `gamemaker_objectinstance_get_handle` | `get_handle` |
| `visible` | `GameObject#isVisible` |  |
| `persistent` | `GameObject#isPersistent` |  |
| `solid` | `` |  |
| `depth` | `` |  |
| `layer` | `` |  |
| `on_ui_layer` | `` |  |
| `alarm` | `` |  |

## Movement And Position

| GameMaker Language | TypeScript |
| - | - |
| `x` | `Transform#position.x` |
| `y` | `Transform#position.y` |
| `xprevious` | `Transform#` |
| `yprevious` | `Transform#` |
| `xstart` | `Transform#` |
| `ystart` | `Transform#` |
| `hspeed` | `RigidBody#linearVelocity.x` |
| `vspeed` | `RigidBody#linearVelocity.y` |
| `speed` | `RigidBody#linearVelocity.magnitude` |
| `direction` | `RigidBody#linearVelocity.` |
| `friction` | `RigidBody#linearDamping` |
| `gravity` | `RigidBody#` |
| `gravity_direction` | `RigidBody#` |

## Object Properties

| GameMaker Language | TypeScript |
| - | - | - |
| `object_index` | `gamemaker_objectinstance_get_object` | `get_object` |

## Sprite Properties

| GameMaker Language | TypeScript |
| - | - |
| `sprite_index` | `SpriteRenderer#` |
| `sprite_width` | `` |
| `sprite_height` | `` |
| `sprite_xoffset` | `` |
| `sprite_yoffset` | `` |
| `image_alpha` | `SpriteRenderer#` |
| `image_angle` | `` |
| `image_blend` | `SpriteRenderer#` |
| `image_index` | `SpriteRenderer#` | frameindex |
| `image_number` | `` | framecount |
| `image_speed` | `SpriteRenderer#` |
| `image_xscale` | `` |
| `image_yscale` | `` |

## Mask And Bounding Box

| GameMaker Language | TypeScript |
| - | - | - |
| `mask_index` | `` |  |
| `bbox_bottom` | `gamemaker_objectinstance_get_boundingbox_y_position` | `get_boundingbox_y_position` |
| `bbox_left` | `gamemaker_objectinstance_get_boundingbox_x_position` | `get_boundingbox_x_position` |
| `bbox_right` | `gamemaker_objectinstance_get_boundingbox_x_position` | `get_boundingbox_x_position` |
| `bbox_top` | `gamemaker_objectinstance_get_boundingbox_y_position` | `get_boundingbox_y_position` |

## Paths

| GameMaker Language | TypeScript |
| - | - | - |
| `path_index` | `` |
| `path_position` | `` |
| `path_positionprevious` | `` |
| `path_speed` | `` |
| `path_scale` | `` |
| `path_orientation` | `` |
| `path_endaction` | `` |

## Timelines

| GameMaker Language | TypeScript |
| - | - |
| `timeline_index` | `` |
| `timeline_running` | `` |
| `timeline_speed` | `` |
| `timeline_position` | `` |
| `timeline_loop` | `` |

## Sequences

| GameMaker Language | TypeScript |
| - | - |
| `in_sequence` | `` |
| `sequence_instance` | `` |

## Physics

| GameMaker Language | TypeScript |
| - | - |
| `` | `` |

## Methods

| GameMaker Language | TypeScript |
| - | - |
| `toString()` | `` |
