.PHONY: help install lint format typecheck test check

PYTHON ?= python3
BACKEND_DIR := backend
BACKEND_APP := app

help:
	@echo "Available targets:"
	@echo "  install     Install backend dependencies with dev extras"
	@echo "  lint        Run Ruff static analysis on backend sources"
	@echo "  format      Apply Ruff formatter to backend sources"
	@echo "  typecheck   Run MyPy on backend sources"
	@echo "  test        Execute backend pytest suite"
	@echo "  check       Run lint, typecheck, and test sequentially"

install:
	cd $(BACKEND_DIR) && $(PYTHON) -m pip install -e .[dev]

lint:
	cd $(BACKEND_DIR) && $(PYTHON) -m ruff check $(BACKEND_APP)

format:
	cd $(BACKEND_DIR) && $(PYTHON) -m ruff format $(BACKEND_APP)

typecheck:
	cd $(BACKEND_DIR) && $(PYTHON) -m mypy $(BACKEND_APP)

test:
	cd $(BACKEND_DIR) && ($(PYTHON) -m pytest || test $$? -eq 5)

check: lint typecheck test
