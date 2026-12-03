import { Colour } from "@gamemaker/input-output/Colour";

function draw_sprite_center_pivot(argument0, argument1, argument2, argument3) {
    var __theta = point_direction((sprite_width / 2), (sprite_height / 2), 0, 0)
    var __radius = point_distance((sprite_width / 2), (sprite_height / 2), 0, 0)
    __theta += image_angle
    var __xx = ((argument2 + (sprite_width / 2)) + lengthdir_x(__radius, __theta))
    var __yy = ((argument3 + (sprite_height / 2)) + lengthdir_y(__radius, __theta))
    draw_sprite_ext(argument0, argument1, __xx, __yy, image_xscale, image_yscale, image_angle, image_blend, image_alpha)
}

function draw_sprite_ext_centerscale(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8) {
    var _xoff = (sprite_get_xoffset(argument0) * image_xscale)
    var _yoff = (sprite_get_yoffset(argument0) * image_yscale)
    var _sprite_width = (gamemaker_sprite_get_x_dimension(argument0) * image_xscale)
    var _sprite_height = (gamemaker_sprite_get_x_dimension(argument0) * image_yscale)
    draw_sprite_ext(argument0, argument1, (argument2 - (((_sprite_width - _xoff) * (argument4 - image_xscale)) / 2)), (argument3 - (((_sprite_height - _yoff) * (argument5 - image_yscale)) / 2)), argument4, argument5, argument6, argument7, argument8)
}

function draw_sprite_ext_flash(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8) {
    gpu_set_fog(true, argument7, 0, 1)
    draw_sprite_ext(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8)
    gpu_set_fog(false, Colour.Black, 0, 0)
}

function draw_sprite_ext_glow() {
    var colour = (argument_count > 9 ? argument[9] : Colour.White)
    var blend = (colour != Colour.White ? Colour.merge(argument[7], colour, glow) : argument[7])
    if (glow < 1) { draw_sprite_ext(argument[0], argument[1], argument[2], argument[3], argument[4], argument[5], argument[6], blend, argument[8]) }
    if (glow > 0) {
        if (colour == Colour.White) { RenderingManager.blendmode = (BlendMode.Additive) }
        gpu_set_fog(true, colour, 0, 1)
        draw_sprite_ext(argument[0], argument[1], argument[2], argument[3], argument[4], argument[5], argument[6], argument[7], glow)
        gpu_set_fog(false, Colour.Black, 0, 0)
        if (colour == Colour.White) { RenderingManager.blendmode = (BlendMode.Default) }
    }
}

function draw_sprite_ext_mode(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8, argument9, argument10) {
    var sprite = argument0
    var index = argument1
    var xx = argument2
    var yy = argument3
    var xscale = argument4
    var yscale = argument5
    var cosAngle = Math.cos(Trigonometry.Deg2Rad * argument6)
    var sinAngle = Math.sin(Trigonometry.Deg2Rad * argument6)
    var tint = argument7
    var alpha = argument8
    var hskew = argument9
    var vskew = argument10
    var sprTex = sprite_get_texture(sprite, index)
    var sprWidth = gamemaker_sprite_get_x_dimension(sprite)
    var sprHeight = sprite_get_y_dimension(sprite)
    var sprXOrig = sprite_get_xoffset(sprite)
    var sprYOrig = sprite_get_yoffset(sprite)
    var _nn = 0
    draw_primitive_begin_texture(5, sprTex)
    var tempX = ((((-sprXOrig) + ((sprYOrig / sprHeight) * _nn)) * xscale) + hskew)
    var tempY = ((((-sprYOrig) + ((sprXOrig / sprWidth) * (-_nn))) * yscale) + vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 0, 0, tint, alpha)
    tempX = ((((sprWidth + ((sprYOrig / sprHeight) * _nn)) - sprXOrig) * xscale) - hskew)
    tempY = ((((-sprYOrig) + ((1 - (sprXOrig / sprWidth)) * _nn)) * yscale) - vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 1, 0, tint, alpha)
    tempX = ((((-sprXOrig) + ((1 - (sprYOrig / sprHeight)) * (-_nn))) * xscale) - hskew)
    tempY = ((((sprHeight - sprYOrig) + ((sprXOrig / sprWidth) * (-_nn))) * yscale) + vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 0, 1, tint, alpha)
    tempX = ((((sprWidth - sprXOrig) + ((1 - (sprYOrig / sprHeight)) * (-_nn))) * xscale) + hskew)
    tempY = ((((sprHeight - sprYOrig) + ((1 - (sprXOrig / sprWidth)) * _nn)) * yscale) - vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 1, 1, tint, alpha)
    draw_primitive_end()
}

function draw_sprite_ext_pivotscale(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8, argument9, argument10) {
    draw_sprite_ext(argument0, argument1, (argument2 - (argument9 * (argument4 - image_xscale))), (argument3 - (argument10 * (argument5 - image_yscale))), argument4, argument5, argument6, argument7, argument8)
}

function draw_sprite_part_ext_glow() {
    var colour = (argument_count > 12 ? argument[12] : Colour.White)
    var blend = (colour != Colour.White ? Colour.merge(argument[10], colour, glow) : argument[10])
    if (glow < 1) { draw_sprite_part_ext(argument[0], argument[1], argument[2], argument[3], argument[4], argument[5], argument[6], argument[7], argument[8], argument[9], blend, argument[11]) }
    if (glow > 0) {
        if (colour == Colour.White) { RenderingManager.blendmode = (BlendMode.Additive) }
        gpu_set_fog(true, colour, 0, 1)
        draw_sprite_part_ext(argument[0], argument[1], argument[2], argument[3], argument[4], argument[5], argument[6], argument[7], argument[8], argument[9], argument[10], glow)
        gpu_set_fog(false, Colour.Black, 0, 0)
        if (colour == Colour.White) { RenderingManager.blendmode = (BlendMode.Default) }
    }
}

function draw_sprite_part_parallax(argument0, argument1, argument2, argument3, argument4) {
    var _mysprite = argument0
    var _mywidth = gamemaker_sprite_get_x_dimension(argument0)
    var _myheight = sprite_get_y_dimension(argument0)
    var _xoffset = (argument2 % _mywidth)
    var _yoffset = (argument3 % _myheight)
    if (_xoffset < 0) { _xoffset += _mywidth }
    if (_yoffset < 0) { _yoffset += _myheight }
    if (_xoffset == 0 and _yoffset == 0) {
        draw_sprite_ext(argument0, argument1, x, y, 2, 2, 0, image_blend, argument4)
    } else {
        draw_sprite_part_ext(argument0, argument1, 0, 0, (_mywidth - _xoffset), (_myheight - _yoffset), (x + (_xoffset * 2)), (y + (_yoffset * 2)), 2, 2, image_blend, argument4)
        draw_sprite_part_ext(argument0, argument1, (_mywidth - _xoffset), (_myheight - _yoffset), _xoffset, _yoffset, x, y, 2, 2, image_blend, argument4)
        draw_sprite_part_ext(argument0, argument1, 0, (_myheight - _yoffset), (_mywidth - _xoffset), _yoffset, (x + (_xoffset * 2)), y, 2, 2, image_blend, argument4)
        draw_sprite_part_ext(argument0, argument1, (_mywidth - _xoffset), 0, _xoffset, (_myheight - _yoffset), x, (y + (_yoffset * 2)), 2, 2, image_blend, argument4)
    }
}

function draw_sprite_part_parallax_scale(argument0, argument1, argument2, argument3, argument4, argument5) {
    var _scale = argument5
    var _mysprite = argument0
    var _mywidth = gamemaker_sprite_get_x_dimension(argument0)
    var _myheight = sprite_get_y_dimension(argument0)
    var _xoffset = (argument2 % _mywidth)
    var _yoffset = (argument3 % _myheight)
    if (_xoffset < 0) { _xoffset += _mywidth }
    if (_yoffset < 0) { _yoffset += _myheight }
    var _xmax = (_mywidth * (2 / _scale))
    var _ymax = (_myheight * (2 / _scale))
    if (_xoffset == 0 and _yoffset == 0) {
        draw_sprite_ext(argument0, argument1, x, y, 2, 2, 0, image_blend, argument4)

    } else {
        draw_sprite_part_ext(argument0, argument1, 0, 0, (_xmax - _xoffset), (_ymax - _yoffset), (x + (_xoffset * _scale)), (y + (_yoffset * _scale)), _scale, _scale, image_blend, argument4)
        draw_sprite_part_ext(argument0, argument1, (_mywidth - _xoffset), (_myheight - _yoffset), Math.min(_xmax, _xoffset), Math.min(_ymax, _yoffset), x, y, _scale, _scale, image_blend, argument4)
        draw_sprite_part_ext(argument0, argument1, 0, (_ymax - _yoffset), Math.min(_xmax, (_xmax - _xoffset)), Math.min(_ymax, _yoffset), (x + (_xoffset * _scale)), y, _scale, _scale, image_blend, argument4)
        draw_sprite_part_ext(argument0, argument1, (_xmax - _xoffset), 0, Math.min(_xmax, _xoffset), Math.min(_ymax, (_ymax - _yoffset)), x, (y + (_yoffset * _scale)), _scale, _scale, image_blend, argument4)
    }
}

function draw_sprite_skew(argument0, argument1, argument2, argument3, argument4, argument5) {
    draw_sprite_skew_ext(argument0, argument1, argument2, argument3, image_xscale, image_yscale, image_angle, image_blend, image_alpha, argument4, argument5)
}

function draw_sprite_skew_ext(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8, argument9, argument10) {
    var sprite = argument0
    var index = argument1
    var xx = argument2
    var yy = argument3
    var xscale = argument4
    var yscale = argument5
    var cosAngle = Math.cos(Trigonometry.Deg2Rad * argument6)
    var sinAngle = Math.sin(Trigonometry.Deg2Rad * argument6)
    var tint = argument7
    var alpha = argument8
    var hskew = argument9
    var vskew = argument10
    var sprTex = sprite_get_texture(sprite, index)
    var sprWidth = gamemaker_sprite_get_x_dimension(sprite)
    var sprHeight = sprite_get_y_dimension(sprite)
    var sprXOrig = sprite_get_xoffset(sprite)
    var sprYOrig = sprite_get_yoffset(sprite)
    draw_primitive_begin_texture(5, sprTex)
    var tempX = (((-sprXOrig) + ((sprYOrig / sprHeight) * hskew)) * xscale)
    var tempY = (((-sprYOrig) + ((sprXOrig / sprWidth) * (-vskew))) * yscale)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 0, 0, tint, alpha)
    tempX = (((sprWidth + ((sprYOrig / sprHeight) * hskew)) - sprXOrig) * xscale)
    tempY = (((-sprYOrig) + ((1 - (sprXOrig / sprWidth)) * vskew)) * yscale)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 1, 0, tint, alpha)
    tempX = (((-sprXOrig) + ((1 - (sprYOrig / sprHeight)) * (-hskew))) * xscale)
    tempY = (((sprHeight - sprYOrig) + ((sprXOrig / sprWidth) * (-vskew))) * yscale)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 0, 1, tint, alpha)
    tempX = (((sprWidth - sprXOrig) + ((1 - (sprYOrig / sprHeight)) * (-hskew))) * xscale)
    tempY = (((sprHeight - sprYOrig) + ((1 - (sprXOrig / sprWidth)) * vskew)) * yscale)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 1, 1, tint, alpha)
    draw_primitive_end()
}

function draw_sprite_skew_ext_cute(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8, argument9, argument10) {
    var sprite = argument0
    var index = argument1
    var xx = argument2
    var yy = argument3
    var xscale = argument4
    var yscale = argument5
    var cosAngle = Math.cos(Trigonometry.Deg2Rad * argument6)
    var sinAngle = Math.sin(Trigonometry.Deg2Rad * argument6)
    var tint = argument7
    var alpha = argument8
    var hskew = argument9
    var vskew = argument10
    var sprTex = sprite_get_texture(sprite, index)
    var sprWidth = gamemaker_sprite_get_x_dimension(sprite)
    var sprHeight = sprite_get_y_dimension(sprite)
    var sprXOrig = sprite_get_xoffset(sprite)
    var sprYOrig = sprite_get_yoffset(sprite)
    var _nn = 0
    draw_primitive_begin_texture(5, sprTex)
    var tempX = ((((-sprXOrig) + ((sprYOrig / sprHeight) * _nn)) * xscale) + hskew)
    var tempY = ((((-sprYOrig) + ((sprXOrig / sprWidth) * (-_nn))) * yscale) + vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 0, 0, tint, alpha)
    tempX = ((((sprWidth + ((sprYOrig / sprHeight) * _nn)) - sprXOrig) * xscale) - hskew)
    tempY = ((((-sprYOrig) + ((1 - (sprXOrig / sprWidth)) * _nn)) * yscale) - vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 1, 0, tint, alpha)
    tempX = ((((-sprXOrig) + ((1 - (sprYOrig / sprHeight)) * (-_nn))) * xscale) - hskew)
    tempY = ((((sprHeight - sprYOrig) + ((sprXOrig / sprWidth) * (-_nn))) * yscale) + vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 0, 1, tint, alpha)
    tempX = ((((sprWidth - sprXOrig) + ((1 - (sprYOrig / sprHeight)) * (-_nn))) * xscale) + hskew)
    tempY = ((((sprHeight - sprYOrig) + ((1 - (sprXOrig / sprWidth)) * _nn)) * yscale) - vskew)
    draw_vertex_texture_colour(((xx + (tempX * cosAngle)) - (tempY * sinAngle)), ((yy + (tempX * sinAngle)) + (tempY * cosAngle)), 1, 1, tint, alpha)
    draw_primitive_end()
}

function scr_draw_sprite_crop(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7) {
    var _sprite_xoffset = sprite_get_xoffset(argument0)
    var _sprite_yoffset = sprite_get_yoffset(argument0)
    var _sprite_width = gamemaker_sprite_get_x_dimension(argument0)
    var _sprite_height = sprite_get_y_dimension(argument0)
    var _true_xanchor = (x - Math.abs(sprite_xoffset))
    var _true_yanchor = (y - Math.abs(sprite_yoffset))
    if (_true_xanchor > argument2 and (_true_xanchor + _sprite_width) < argument4 and _true_yanchor > argument3 and (_true_yanchor + _sprite_height) < argument5) {
        draw_self()
        return;
    }
    var _leftcrop = Interpolation.clamp((argument2 - _true_xanchor), 0, Math.abs(_sprite_width))
    var _topcrop = Interpolation.clamp((argument3 - _true_yanchor), 0, Math.abs(_sprite_height))
    var _rightcrop = Interpolation.clamp((argument4 - _true_xanchor), 0, Math.abs(_sprite_width))
    var _bottomcrop = Interpolation.clamp((argument5 - _true_yanchor), 0, Math.abs(_sprite_height))
    draw_sprite_part(argument0, argument1, _leftcrop, _topcrop, _rightcrop, _bottomcrop, ((argument6 - _sprite_xoffset) + _leftcrop), ((argument7 - _sprite_yoffset) + _topcrop))
}

function scr_draw_sprite_crop_ext(argument0, argument1, argument2, argument3, argument4, argument5, argument6, argument7, argument8, argument9, argument10, argument11) {
    var _sprite_xoffset = sprite_get_xoffset(argument0)
    var _sprite_yoffset = sprite_get_yoffset(argument0)
    var _sprite_width = (gamemaker_sprite_get_x_dimension(argument0) * argument8)
    var _sprite_height = (sprite_get_y_dimension(argument0) * argument9)
    var _true_xanchor = (x - (Math.abs(_sprite_xoffset) * argument8))
    var _true_yanchor = (y - (Math.abs(_sprite_yoffset) * argument9))
    if (_true_xanchor > argument2 and (_true_xanchor + _sprite_width) < argument4 and _true_yanchor > argument3 and (_true_yanchor + _sprite_height) < argument5) {
        draw_sprite_ext(argument0, argument1, argument6, argument7, argument8, argument9, 0, argument10, argument11)
        return;
    }
    var _leftcrop = Interpolation.clamp((argument2 - _true_xanchor), 0, Math.abs(_sprite_width))
    var _topcrop = Interpolation.clamp((argument3 - _true_yanchor), 0, Math.abs(_sprite_height))
    var _rightcrop = Interpolation.clamp((argument4 - _true_xanchor), 0, Math.abs(_sprite_width))
    var _bottomcrop = Interpolation.clamp((argument5 - _true_yanchor), 0, Math.abs(_sprite_height))
    draw_sprite_part_ext(argument0, argument1, _leftcrop, _topcrop, _rightcrop, _bottomcrop, ((argument6 - _sprite_xoffset) + _leftcrop), ((argument7 - _sprite_yoffset) + _topcrop), argument8, argument9, argument10, argument11)
}

function scr_draw_sprite_tiled_area() {
    var sprite = argument[0]
    var subimg = argument[1]
    var xx = argument[2]
    var yy = argument[3]
    var x1 = argument[4]
    var y1 = argument[5]
    var x2 = argument[6]
    var y2 = argument[7]
    var xscale = argument[8]
    var yscale = argument[9]
    var col = (argument_count > 10 ? argument[10] : Colour.White)
    var alpha = (argument_count > 11 ? argument[11] : 1)
    var sw = (gamemaker_sprite_get_x_dimension(sprite) * xscale)
    var sh = (sprite_get_y_dimension(sprite) * yscale)
    var i = ((x1 - ((x1 % sw) - (xx % sw))) - (sw * (x1 % sw) < (xx % sw)))
    var j = ((y1 - ((y1 % sh) - (yy % sh))) - (sh * (y1 % sh) < (yy % sh)))
    var jj = j
    while (i <= x2) {
        while (j <= y2) {
            if (i <= x1) {
                var left = (x1 - i)
            } else {
                left = 0
            }
            var X = (i + left)
            if (j <= y1) {
                var top = (y1 - j)
            } else {
                top = IMAGE_LOGO
            }
            var Y = (j + top)
            if (x2 <= (i + sw)) {
                var width = (((sw - ((i + sw) - x2)) + 1) - left)
            } else {
                width = (sw - left)
            }
            if (y2 <= (j + sh)) {
                var height = (((sh - ((j + sh) - y2)) + 1) - top)
            } else {
                height = (sh - top)
            }
            draw_sprite_part_ext(sprite, subimg, left, top, width, height, X, Y, xscale, yscale, col, alpha)
            j += sh
        }
        j = jj
        i += sw
    }
    return 0;
}
