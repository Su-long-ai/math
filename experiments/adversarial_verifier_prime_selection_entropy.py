def prime_entropy(J, mass_per_prime):
    masses=[mass_per_prime]*J
    total=sum(masses)
    same=sum(x*x for x in masses)
    return total,max(masses),same

for J in (10,100,1000):
    M,mx,same=prime_entropy(J,1.0)
    assert abs(mx/M - 1/J) < 1e-12
    assert abs(same/(M*M) - 1/J) < 1e-12
    print({
        "prime_layers":J,
        "max_single_prime_fraction":mx/M,
        "same_prime_pair_fraction":same/(M*M)
    })
