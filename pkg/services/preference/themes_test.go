package pref

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestIsValidThemeID(t *testing.T) {
	tests := []struct {
		themeID string
		valid   bool
	}{
		{themeID: "dark", valid: true},
		{themeID: "light", valid: true},
		{themeID: "system", valid: true},
		{themeID: "1980", valid: true},
		{themeID: "invalid", valid: false},
	}
	for _, test := range tests {
		assert.Equal(t, test.valid, IsValidThemeID(test.themeID))
	}
}

func TestGetThemeByID1980(t *testing.T) {
	theme := GetThemeByID("1980")

	assert.NotNil(t, theme)
	assert.Equal(t, "1980", theme.ID)
	assert.Equal(t, "dark", theme.Type)
	assert.True(t, theme.IsExtra)
}
