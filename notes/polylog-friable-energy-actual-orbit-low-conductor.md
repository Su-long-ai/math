# An exact low-conductor spectrum on the marked composite orbit

19 December 2026 UTC. **A phase-sensitive main-spectrum
payment in the double-record upper bound. No uniform
arithmetic-progression asymptotic is assumed, and the
high-conductor remainder is not bounded.** The
decomposition is on the actual real \(d\)-orbit.
Its denominator statement is relative to its chosen
anchor, not a statement about every absolute angle.

## 1. True small GCDs before taking the residue projection

Use \(L=\log V\), \(y\ll L^{3/2}\), the actual squarefree
old stock \(A_B(H)\), and the frozen missing-prime
moduli \(q\in\mathcal Q\) of
[the double-record receiver](polylog-friable-energy-double-record-sparse-orbits.md).
Write \(F=F_H\), \(P_q\) for the normalized \(q\)-rotation
average, \(E_q(F)=\|P_q|F|^2\|_2^2\), and
\({\cal E}^+=\sum_q\int E_q(F_H)H^{-\lambda}dH/H\).
All angle and height measures are unchanged.

We give fixed parameters: \(\lambda=.748\),
\(j=\lfloor L^{.69}\rfloor\), and at least
\(D_0=\lfloor L^{.721}\rfloor\) prime divisors of the
true nonzero \(h\) in a predetermined old band
\(\mathcal I\subseteq [P,2P]\), \(P=L^b\).
As before \(\mathcal D\) is its actual \(j\)-product menu,
and \(\log q_{\max}=o(j\log L)\).
If that real band cannot supply \(D_0\) primes the source
is empty; otherwise \(b\ge .721-o(1)\), and always
\(b\le1.5+o(1)\).

First pay words where either **actual same-difference
pair** has gcd exceeding \(S_0=\exp(L^{.69})\).
This is a positive restriction on the original physical
count, **before** paying the \(d\)-label or its residue
record. Apply the
[balanced true gcd tail](polylog-friable-energy-marked-radius-and-radical-frontier.md#2-pay-a-true-large-receiving-gcd-against-its-actual-radical)
with the full old palette on the receiving leg, using
\(\log\operatorname{rad}_B(|h|)\le L\) and symmetry in
the two legs. Its Euler exponent is .689 and .69 is
strictly larger. It costs at most
\({\cal E}^+\exp(-cL^{.69})\). This applies to any
positive subcollection, without taking a maximum of the
true row multiplicity.

For each subsequently selected **actual** \(d\mid h\),
define \(F^{(d)}\) to be the angular sum of the actual
subset of \(A_B(H)\) with \(\gcd(n,d)\le S_0\).
The retained words use this stock on both sides:
if \(d\mid h=x-x'\), then
\(\gcd(x,d)=\gcd(x',d)\mid \gcd(x,x')\).
The same holds on the other shore. Thus replacing the
small-pair-GCD restriction by this stock is a positive
enlargement for that fixed \(d\), not a spurious constraint
on unrelated words. In (2) of the double-record note we
may use \(Z_{d,q}(F^{(d)})\) in the remaining upper.
Uniformly in the actual menu, \(S_0=d^{o(1)}\) because
\(\log d\ge (.721-o(1))j\log L\).

## 2. Exact main spectrum relative to one real anchor

On each \(d\)-orbit choose the unique representative
\(\theta_0\in[0,1/d)\), up to endpoints of measure zero.
The same calculation works for a measurable transversal
choosing one point of each actual orbit. Group the
residue coefficients of \(F^{(d)}\) at \(\theta_0\) by
\(g=\gcd(c,d)\), with \(g\mid d,\ g\le S_0\).
For \(m=d/g\) these coordinates are indexed by
\(u=c/g\in U(m)\). Fix a conductor cutoff
\(R=d^\delta\), with \(\delta=.15\) in the example,
and let \(\mathcal X_m\) contain **all** characters on
\(U(m)\) of primitive conductor at most \(R\),
lifted to \(m\). Its size \(m_g\) satisfies
\(m_g\le\sum_{r\mid m,\,r\le R}\varphi(r)\le\tau(d)R\).

Let \(S_{g,\chi}(\theta)\) be the true twisted stock sum
on the original height:
\[
 S_{g,\chi}(\theta)=
  \sum_{\substack{n\in A_B(H)\\(n,d)=g}}
                           \overline{\chi(n/g)}e(n\theta).
\]
At \(\theta_0\) the orthogonal projection of the true
residue vector onto \(\mathcal X_m\) has coordinates
\[
       v_{g,u}(\theta_0)
        =\frac1{\varphi(m)}
                    \sum_{\chi\in\mathcal X_m}
                         S_{g,\chi}(\theta_0)\chi(u).
\]
Reconstruct \(F_{\rm main}(\theta_0+i/d)\) by the finite
inverse DFT, namely \(\sum_{g,u}v_{g,u}(\theta_0)e(gui/d)\).
Write \(F_{\rm rem}=F^{(d)}-F_{\rm main}\).
This is an exact linear split of the actual coefficients
at each anchor. No phase or stock coefficients have yet
been estimated.

If \(i/d\) has reduced denominator at most \(R\), then on
each class \(g\) the function \(e(gui/d)\) of \(u\in U(m)\)
factors through the units modulo a divisor of that
reduced denominator. Its character span therefore lies
in \(\mathcal X_m\), which is closed under conjugation.
The projected-off residue vector is orthogonal to it.
Consequently
\[
      F_{\rm rem}(\theta_0+i/d)=0
      \quad\text{when the reduced denominator of }i/d
                                  \text{ is at most }R.       \tag{1}
\]
This is exact even if many other shifts in the orbit are
large. It does not assert vanishing at low *absolute*
denominators of \(\theta_0+i/d\), or under an external
unrelated \(q\)-shift.

## 3. Pay the main projection at the original marked norm

For each \(g\), Cauchy at a single \(u\) and orthogonality
over \(U(m)\) give
\[
           \sum_{u\in U(m)}|v_{g,u}(\theta_0)|^4
       \le \frac{m_g}{\varphi(m)^3}
                     \left(\sum_\chi|S_{g,\chi}(\theta_0)|^2\right)^2 .
                                                                  \tag{2}
\]
The magnitudes of the residue coefficients on the
reconstructed orbit repeat these actual anchor values.
Take the \(\ell^2\) triangle inequality over the residue
coordinates \(u\) **outside the actual \(q\)-average**
in the norm \(Z_{d,q}\) of the double-record note.

In more detail, let
\(X_{g,\chi}=1_{[0,1/d)}|S_{g,\chi}|^2\) on the actual
anchor strip. Repeating its anchor intensity is exactly
\(dP_d X_{g,\chi}\). The nonnegative
\(P_q\sum_\chi X_{g,\chi}\) has support on at most \(q\)
sites of each literal \(d\)-orbit: each \(q\)-translate
starts from a single anchor on its own orbit.
Finite-support Cauchy on that orbit gives the factor
\(q/d\) on applying \(P_d\) to its squared norm.
This estimate keeps the actual \(q\), even if those
translated anchors repeat.

For each fixed \(\chi\), positivity of the averaging and
the physical expansion of the true marked square give
\[
             \|P_q X_{g,\chi}\|_2^2
      \le E_q(S_{g,\chi})\le E_q(F).
\]
The last step bounds the signed coefficient sum by the
positive count on the original stock: each retained
root has a coefficient of modulus one, and the same
literal \(q\mid h\) condition remains in the expansion.
It is not a comparison of general masked Fourier series
by their absolute coefficients. Cauchy on the \(m_g\)
characters therefore gives
\(\|P_q\sum_\chi X_{g,\chi}\|_2^2\le m_g^2 E_q(F)\).
Using (2), the orbit factor \(q/d\), and the two factors
\(d\) from repeating the anchor intensity yields
\[
  Z_{d,q}(F_{\rm main})
      \le qd \sum_{\substack{g\mid d\\g\le S_0}}
                 \frac{m_g^3}{\varphi(d/g)^3} E_q(F)
      \le q\,d^{-2+3\delta+o(1)} E_q(F).                     \tag{3}
\]
Different \(g\)'s occupy disjoint residue coordinates.
The last inequality uses only \(g\le d^{o(1)}\),
\(\tau(d)=d^{o(1)}\), and
\(\varphi(d/g)=(d/g)\,d^{-o(1)}\).
All \(o(1)\)'s here are relative to the actual \(\log d\);
they do not invoke a generic \(H^{o(1)}\) loss at scale
\(L^{.69}\).

Use the mixed-norm triangle inequality on
\(F^{(d)}=F_{\rm main}+F_{\rm rem}\) in the double-record
upper. The factor \(d\) from the second residue record
and the real \(\binom{\#\mathcal I}{j}/\binom{D_0}{j}\)
menu give relative log exponent
\[
                   (3b\delta-.721+o(1))j\log L.
\]
At \(\delta=.15\), this is at most
\((-.046+o(1))j\log L\).
Thus the main projection, at the **same marked norm**,
is paid by \({\cal E}^+\exp(-cL^{.69}\log L)\),
in addition to the separately paid large-GCD sector.
The remaining upper is
\[
        \frac1{\binom{D_0}j}\sum_{d\in\mathcal D}d
           \sum_{q\in\mathcal Q}\int_1^V
                    Z_{d,q}(F_{\rm rem})H^{-\lambda}\frac{dH}{H}.
\]
In particular (1) and (3) make no independence claim
about its phases at high relative denominators. Nor
do they allow one to replace \(E_q(F_{\rm rem})\) by
\(E_q(F)\) in another argument: the remainder need not
have positive physical coefficients. This exact
main-spectrum payment does not settle that term.
