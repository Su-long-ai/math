# Checkpoint: every exact A01 cofactor-determinant fibre is subpower

For two opposite-sign chords let
\[
\tau=jQ-j'Q',\qquad
\Omega=jQ'-j'Q.
\]
A01 already proved
\[
\tau+\Omega=(j-j')(Q+Q'),
\qquad
\tau-\Omega=(j+j')(Q-Q'),
\]
so fixed \((\tau,\Omega)\) is divisor-thin whenever \(\Omega\ne\pm\tau\).

A07 closes the two boundary fibres.

* If \(\Omega=\tau\), then either \(j+j'=0\), which gives \(j\mid\tau\) followed by a fixed sum-of-two-squares norm in the chord sums, or \(Q=Q'\), which gives \((j-j')\mid\tau\) followed by two fixed \(d^2+3s^2\) norms.
* If \(\Omega=-\tau\), either \(j-j'=0\) or \(Q=-Q'\), again reducing to level divisors and fixed binary norms.

Hence uniformly
\[
\boxed{m_{\tau,\Omega}\ll M^\eta}
\]
for every nonzero fixed level and every exact integer cofactor determinant.

Proof: notes/a07-all-cofactor-determinant-fibres.md.

Regression: experiments/a07_cofactor_determinant_checks.py.
