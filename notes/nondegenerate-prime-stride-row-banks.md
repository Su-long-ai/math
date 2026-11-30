# Removing sparse row-pair degeneracies at the exact stride threshold

In the
[regular light stride reduction](regular-light-stride-reduction-and-sharpness.md),
the fourth scalar energy can further be restricted to pairs
of chords whose individual residue rows have distinct local
derivatives. In fact any independently supplied sparse graph
of forbidden row pairs is harmless. The resulting sufficient
estimate is still open. This is a signed-bank argument; a
positive comparison at high amplitudes alone does not justify
an unweighted mixed integral outside that sector.

Use the original notation \(n,A,T,F,B=\int |F|^4\),
\(p\asymp P_0\asymp\sqrt n\), and a good deletion
\(A_p\) from the regular-light bound. Let the actual retained
root row sizes be at most \(B_0\). Only true chords of
nonzero actual score are used. For row \(r\bmod p\) define
\[
 U_r=|F_{A_p\cap(r+p\mathbb Z)}|^2-z_r,\qquad U_p=\sum_r U_r,
\]
where \(z_r\) is its true score-zero coefficient. All
coefficients of \(U_r\) are nonnegative, \(U_r\) is real
and \(|U_r|\le B_0^2\), and \(0\le z_p=\sum_r z_r\le3n\).
In particular
\[
 \sum_r|U_r|\le\sum_r(|F_{A_r}|^2+z_r)=U_p+2z_p.
 \tag{1}
\]

For every prime independently prescribe a forbidden directed
relation \(\mathcal D_p\) on its root rows, with at most
\(\Lambda\) outgoing neighbors per row; loops are allowed.
It can depend on the entire actual input \(A\) and \(p\),
not on the unknown score. The actual allowed two-chord bank
is
\[
 V_p=U_p^2-\sum_{(r,s)\in\mathcal D_p}U_rU_s .
 \tag{2}
\]
Its integer coefficients are nonnegative, counting ordered
two-chord choices with allowed rows, and remain supported
only at exact integers \(d\) divisible by \(p\). But \(V_p\)
need not be nonnegative pointwise on the frequency torus.

Write \(a=\Lambda B_0^2\) (uniform over the selected primes).
By (1),
\[
 V_p\ \ge\ U_p^2-a(U_p+6n)
       \ \ge\ -a^2/4-6an                                       \tag{3}
\]
globally. Now let
\(\Omega_p=\{|F_{A\setminus A_p}|\le |F|/2\}\), whose complement
has at most \(2^{-12}T\) of the eighth mass by the good
deletion. On its intersection with
\(\{|F|^2\ge C P_0(n+a)\}\), for a sufficiently large
absolute \(C\), the usual positive row bank implies
\[
 U_p\ge |F|^2/(4p)-3n\gg |F|^2/P_0,\qquad U_p\ge C'(n+a).
\]
On that sector the first inequality of (3) also gives
\(V_p\ge U_p^2/2\). Outside the high-amplitude condition
the eighth mass is at most \(C^2 P_0^2(n+a)^2 B\).
Consequently if \(T\) exceeds \(P_0^2(n+a)^2 B\) times
a sufficiently large absolute constant, then
\[
 \int |F|^4 V_p
    \ \ge\ c\,T/P_0^2-(a^2/4+6an)B
    \ \gg\ T/P_0^2.
 \tag{4}
\]
The negative-part loss uses the actual unmarked fourth
mass \(B\), not a putative sign on \(V_p\).

For any full-order subfamily of \(m\) good primes put
\(E_p^{\rm allowed}=\int |V_p|^2\). The integral (4)
has exact form \(\sum_{p\mid d}R(d)\widehat V_p(d)\), where
\(R\) is the coefficient of \(|F|^4\). The same nonzero
divisor-weighted Cauchy argument, with the zero label
\(R(0)=B\) counted separately, proves
\[
 T\ll_{\sigma,C}
 P_0^2(n+a)^2 B+m B^2+
                   \frac{P_0^4}{m^2}\sum_p E_p^{\rm allowed}.
 \tag{5}
\]
It follows by applying (4) and rearranging when \(T\) is
larger than the first two terms, and is immediate otherwise.
For \(B_0\le1+M^\nu n/P_0\), \(P_0\asymp\sqrt n\), and
\(\Lambda=M^{o(1)}\), the first two terms are fifth-scale
up to arbitrary \(M^\eta\) by choosing \(\nu\) small.
Therefore the sharp sufficient average \(\sum E_p^{\rm allowed}
\ll M^\eta n^4\) need only count exact equal levels between
two allowed row pairs. Each pair may be restricted
separately by the relation on its own rows.
This conclusion also holds at every fixed polynomial
density as in the earlier note.

### Choosing the row rules

Exclude primes dividing the leading coefficient or the
fixed small integers from \(P'\); only boundedly many
eligible primes are affected by polynomial height. On the
regular rows \(P'(r)\ne0\). The relation
\(P'(r)=P'(s)\bmod p\) then has degree at most two as a
condition on \(s\) and forbids at most two candidates.
In particular this removes same-row pairs and, for pure
cubes, also the opposite row \(r=-s\).

More generally, for every regular \(r\) one may forbid a
prescribed list of \(J\) ratios \(P'(s)/P'(r)\in\mathbb F_p\),
independently for each \(r,p\). This gives \(\Lambda\le2J\).
For a fixed power target excess \(T\ge n^{5+\delta}\)
and lightness \(B_0\ll n^{1+\epsilon}/P_0\) at polynomial
density, any \(J\le n^{\delta/4}\) still preserves (4)
for sufficiently small \(\epsilon\) and divisor loss.
For example one may remove every ratio represented by
two nonzero integers of magnitudes at most \(n^{\delta/8}\),
up to harmless constants. This is a local modular ratio
restriction on true rows, not a restriction claimed at
all primes simultaneously for one tuple.

Writing the two actual gaps as \(p u,p v\), an accepted
\(p\)-block at exact \(d\) obeys
\[
 d/p\equiv P'(r)u+P'(s)v\pmod p .
\]
With unequal derivatives, this constraint determines \(u,v\)
modulo \(p\) once their actual normalized ordinary total is
specified modulo \(p\). This extra rank would fail on the
removed same-derivative rows; it does not supply that total,
bound the number of actual lifts in a prescribed residue,
or imply the still-needed exact scalar energy upper.

[Finite exact checks](../experiments/nondegenerate_stride_row_checks.py)
verify the actual coefficients, the derivative rank and a real negative phase.

The proof uses the weight \(|F|^4\) on the unrestricted
opposite block. It does **not** by itself remove these
forbidden pairs on both sides of the unweighted distinct
prime-pair convolution: its signed spill term would have
to be checked again with that different weight.
