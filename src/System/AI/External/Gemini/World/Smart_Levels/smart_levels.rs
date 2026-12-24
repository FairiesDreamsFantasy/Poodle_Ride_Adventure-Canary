#![no_std]

pub const MIN_PATH_OBSTACLE_SPACING_FEET: f64 = 300.0 * 3.28084;

pub fn clamp_obstacle_spacing(spacing_feet: f64) -> Result<f64, &'static str> {
    if !spacing_feet.is_finite() {
        return Err("non-finite obstacle spacing");
    }
    Ok(spacing_feet.clamp(MIN_PATH_OBSTACLE_SPACING_FEET, 5000.0))
}
