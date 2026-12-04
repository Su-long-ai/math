def balanced_support_bound_exponent(gamma):
    # N = n^gamma. True chord-leg amplitude is n^{-1-gamma/2}.
    # alpha^4 n^6 = n^{2-2 gamma}.
    return 2 - 2 * gamma

for gamma in (0, 1, 1.5, 2):
    print({
        "row_population_exponent_gamma": gamma,
        "true_leg_amplitude_exponent": -1 - gamma/2,
        "balanced_trace_upper_exponent": balanced_support_bound_exponent(gamma),
    })

assert balanced_support_bound_exponent(2) == -2
assert balanced_support_bound_exponent(1) == 0
