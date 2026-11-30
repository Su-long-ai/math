# A local-square obstruction and a major-multiplier exit at the critical modulus

These are independent checks on the balanced rational carrier
regime \(M\asymp n^2,\ q\asymp M^{5/2}\), for pure cubes in
the two main statements. They do not prove a uniform power
saving for all nonzero residue fibers of actual cubic chords.

## 1. Finitely many square tests can saturate the quotient budget

The true factorization for positive \(x>y\) is
\[
 N=x^3-y^3=hD,\qquad
 h=x-y,\quad D=x^2+xy+y^2,\quad 4D-h^2=3(x+y)^2.
\]
Fix a prime \(q\asymp M^{5/2}\) and an arbitrary collection
of local square tests whose combined modulus has
\(S=M^{o(1)}\). There exists \(v\ne0\bmod q\) and
\(M^{1/2-o(1)}\) distinct **candidate** integers \(N\equiv v\bmod q\)
which meet all of the following necessary conditions:

* \(N=hD\) lies in the true physical size range with
  \(h\in[M/4,M/3]\), and \(D\) is genuinely an Eisenstein norm.
* The continuous positive roots
  \((\sqrt{(4D-h^2)/3}\pm h)/2\) are in \([1,M]\).
* \(4D-h^2=3z^2\) has a compatible, parity-correct
  integer residue \(z\) for every specified local test.

Indeed take \(a,b\) in a sufficiently small fixed interval
about \(M/2\) and take
\[
 h\equiv1,\quad a\equiv2,\quad b\equiv1\pmod{6S},\qquad
 D=a^2+ab+b^2.
\]
Then the continuous range holds with a fixed margin and
\((4D-h^2)/3\equiv9\pmod{2S}\), so \(z=3\) works modulo
\(2S\) and \(z,h\) have the same parity. There are
\(\gg M^3/S^3=M^{3-o(1)}\) triples \((h,a,b)\).
Each \(N\) arises from divisor-many \(h\) and, for each \(h\),
divisor-many representations of \(D\) by \(a^2+ab+b^2\)
(the latter follows by factorization up to units in the
Euclidean ring of Eisenstein integers). Thus there are
\(M^{3-o(1)}\) distinct candidates. No candidate is zero
modulo \(q\), since \(0<h,D<q\) for large \(M\) and \(q\)
is prime. Pigeonholing modulo \(q\) proves the assertion.

This is **not** a construction of \(M^{1/2-o(1)}\)
actual cubic differences in a single residue. It shows
why replacing the true square by these necessary
independent local tests cannot deliver a fixed saving at
the critical quotient scale.

## 2. Small rational numerator multipliers can be excluded

Let \(H\asymp M^{1/2}\) and let \(a\not\equiv0\pmod q\).
Suppose \(a\equiv s/t\pmod q\) with
\(0<|s|\le M^\nu\), \(1\le |t|\le M^{1-\zeta}\),
where \(0<\nu<1/8\) and \(\zeta>0\) are fixed.
For every interval of \(H\) consecutive residues,
the number of true \(x\in[1,M]\) for which \(a x^3\)
lies in that interval is
\[
 \ll_{\nu,\zeta,\eta}
 M^\eta\bigl(M^{3/7+4\nu/7}
             +M^{1/3+\nu}+M^{1/2-\zeta/3}\bigr).
\]
All the exponents have a strict margin below \(1/2\).

Indeed multiply the residues by \(t\) and enlarge to
an interval of \(T=O(1+|t|H)\) integers, before reduction
modulo \(q\); a possible sign change can be absorbed into
the interval. On dyadic \(x\asymp X\), true points
satisfy \( |s|x^3=qk+c+O(T)\) for integer \(k\) in
a single interval with \(O(1+|s|X^3/q)\) positions.
If this number is bounded, there are
\(O(1+(T/|s|)^{1/3})\) roots by the ordinary cubic
growth bound. Otherwise let \(N\asymp |s|X^3/q\).
An actual root is within
\(\delta_T\ll T/(|s|X^2)\) of
\(f(k)=((qk+c)/|s|)^{1/3}\). Here
\(\delta_T=o(1)\) in this range, and
\(|f'''|\asymp \Lambda=(q/|s|)^3/X^8\).
The positive Fejér majorant with order \(J\), truncated
at \(O(1/\delta_T)\) if needed, and the [classical third
derivative estimate](https://arxiv.org/abs/1601.04493)
give the upper
\[
 O\bigl(N\delta_T+N/J+
        N\Lambda^{1/6}J^{1/6}+N^{1/2}\Lambda^{-1/6}\bigr).
\]
Take \(J\asymp M^{1/14+3\nu/7}\).
The terms are, respectively, \(O(TM/q)\),
\(O(M^{3/7+4\nu/7})\), \(O(M^{3/7+4\nu/7})\)
and \(O(M^{1/3+\nu})\), since the expressions in
\(X\) increase up to \(X=M\). Sum over dyadic shells
and include the bounded-\(N\) cases.
The test requires the small numerator and does not
assert that every adaptive multiplier permits one.

## 3. Multipliers for the same fixed true set are rigid

Suppose \(q\gg H^2\) is prime and a fixed actual set
of \(K\) roots has its \(P\)-values contained after
each of two unit dilations \(a,a'\) in possibly
different translated intervals of length \(H\).
Fix one root \(x_0\), and lift the two residue
differences from its corresponding values as
\(u_x,v_x\in[-H,H]\). All \(2\times2\) determinants
of these lifted pairs vanish: they are divisible
by \(q\) and have absolute value at most \(2H^2<q\).
The pairs therefore lie on an integer line with
primitive direction \((s,t)\) of size \(O(H/K)\),
using at least \(K/3\) distinct pairs for fixed
degree-three \(P\) at primes larger than the fixed
leading coefficient. In particular \(a'/a\equiv
t/s\pmod q\), and at most \(O(1+(H/K)^2)\) dilations
can simultaneously work for that same true set.
The existing [fixed-input determinant count](modular-AP-determinant-Fejer.md)
cuts almost all possible moduli as well; neither
observation guarantees that the single adaptive
modulus extracted from a real carrier is typical.
