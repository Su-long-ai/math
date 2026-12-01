# Two-endpoint root profiles close the good-prime degree-nine spacing gap

For the actual rational even-\(t\) degree-nine quotient, **all**
genuine regular native square matches at **chart-good** primes
now cost \(O_\eta(M^\eta n^3)\), with no height, rank, or
same-profile assumption other than the already proved polynomial
chart height. This cuts the previously omitted same-\(p^2\)-residue
matches in different local and/or real profiles. The argument is
a two-endpoint product formula for an integer-valued observation;
it does not count elliptic points in general and does not require
a bound for the rank of the varying curve.

## 1. An adelic spacing lemma for a genuine integer observation

Fix \(d\ge2\). Let \(F(X)\in\mathbb Q[X]\) have degree \(d\),
nonzero leading coefficient \(a\), and polynomial height in \(M\).
Consider integer \(x\) of polynomial size with
\[
                 F(x)\in\mathbb Z,\qquad |F(x)|\le H ,
                  \qquad 1\le H\le M^{O(1)}.
\]
Let \(K\ge1\). There exists a set of at most
\[
                   O_\eta\bigl(M^\eta(1+H^{2/d}/K)\bigr)
                                                               \tag{1}
\]
exceptional such integers, depending only on \(F,H,K\) and
the fixed polynomial-height bound, with the following property:
if two distinct actual admissible integers \(x_1,x_2\)
have a divisor \(m\ge K\) of \(x_2-x_1\) coprime to the
denominator of \(a\), at least one of the two is exceptional.
No prior restriction on the real interval or local profile
of either endpoint is made.

The roots of \(F\) themselves are already a bounded exceptional
set, so assume both observed values nonzero. In the reals put
\[
     J=|a|^{-1/d},\qquad X_0=H^{1/d},\qquad
     D_\infty=|x_2-x_1|/J .
\]
For a finite prime \(\ell\) write
\[
 c_\ell=-v_\ell(a)/d,\qquad w_\ell=v_\ell(x_2-x_1),\qquad
 b_\ell=\max(0,c_\ell-w_\ell),\qquad B=\prod_\ell \ell^{b_\ell}.
\]
These weights need not be integral. Since \(x_2-x_1\) is an
integer and \(m\) is coprime to the leading denominator,
the ordinary product formula gives
\[
        D_\infty B
          =\prod_\ell \ell^{\max(0,w_\ell-c_\ell)}
          \ \ge\ m.                                           \tag{2}
\]

At each \(\ell\) embed the roots of \(F\) in an algebraic
closure of \(\mathbb Q_\ell\), counting multiplicities.
Integrality at either endpoint is
\[
                    \sum_{\alpha:F(\alpha)=0}
                             v_\ell(x_i-\alpha)\ \ge d c_\ell .
                                                               \tag{3}
\]
If \(b_\ell=0\) and \(c_\ell>0\), at least one root must
be at depth \(c_\ell\) or more. This is the usual single-point
integral profile condition. If \(b_\ell>0\), write \(j_{i,\ell}\)
for the number of roots with \(v_\ell(x_i-\alpha)>w_\ell\).
The two strict balls are disjoint by the ultrametric inequality;
these counts sum to at most \(d\). Both are positive by (3).
Since every root outside the ball has depth at most \(w_\ell\),
one root inside the ball has depth at least
\[
 c_\ell+b_\ell\,\frac{d-j_{i,\ell}}{j_{i,\ell}}.
                                                               \tag{4}
\]
This is simultaneous for the two endpoints. The elementary
inequality
\[
 \frac{d-j_{1,\ell}}{j_{1,\ell}}
       +\frac{d-j_{2,\ell}}{j_{2,\ell}}\ \ge 2
\]
follows from \(j_{1,\ell}+j_{2,\ell}\le d\).
For each chosen local root, an algebraic disk meeting
the rational integers imposes one integer residue class
with modulus the ceiling of its depth as an exponent.
Thus the Chinese remainder theorem gives a literal
integer-progression pitch \(P_i\) for each endpoint profile,
with
\[
 \frac{P_i}{J}\ \ge\ B_i,\qquad
 B_i=\prod_{\ell:\,b_\ell>0}
                 \ell^{\,b_\ell(d-j_{i,\ell})/j_{i,\ell}},\qquad
 B_1B_2\ \ge\ B^2 .                                          \tag{5}
\]
This uses \(J=\prod_\ell\ell^{c_\ell}\). When \(c_\ell\le0\),
we impose no pitch there, which only strengthens (5).
No arbitrary rounding of the normalized leading scale is
used.

At the real place, every actual point satisfies
\[
                  \prod_{\alpha:F(\alpha)=0}
                         |x_i-\alpha|/J \ \le X_0^d.          \tag{6}
\]
If \(D_\infty\le6X_0\) use the usual real interval
\(|x_i-\alpha|/J\le X_0\) about one root.
Otherwise let \(j_{i,\infty}\) count the roots inside the
complex ball of radius \(J D_\infty/3\) about \(x_i\).
The real centers are separated by \(J D_\infty\), so the
balls are disjoint and the counts sum to at most \(d\).
Both are positive by (6). The other distances are at least
\(D_\infty/3\) in intrinsic normalized units. Hence one root
has
\[
 |x_i-\alpha|/J
              \le X_0 \bigl(D_\infty/(3X_0)\bigr)^{
                                  -(d-j_{i,\infty})/j_{i,\infty}} .
                                                               \tag{7}
\]
When creating a fixed family of profiles, replace
\(D_\infty/(3X_0)\) in (7) by the preceding power of two.
Call this common base \(A\), and take \(A=1\) in the
short-separation case. Then always
\(A\ge D_\infty/(6X_0)\).
Writing \(A_i=A^{(d-j_{i,\infty})/j_{i,\infty}}\)
in (7) (or \(A_i=1\) in the short case), we get
\(A_1A_2\ge A^2\). The resulting real interval, centered at
the real part of the selected root, has diameter
\(O(J X_0/A_i)\).

Together (2), (5), (7) imply that at least one endpoint
has \(B_i A_i\ge BA\ge m/(6X_0)\).
Its real interval divided by its integer progression pitch
is therefore \(O(X_0^2/m)\). To construct the exceptional set,
enumerate all admissible profile choices and take those
whose real diameter divided by their pitch is
\(O(X_0^2/K)\), with the absolute constant just proved.
Each contains \(O(1+X_0^2/K)\) integers.

Here the family really has only \(O_\eta(M^\eta)\) choices.
All finite primes are divisors of the fixed leading denominator;
at each such prime there is either no mismatch, or an integer
\(w_\ell<c_\ell\) and one of the bounded root-count and
root-index choices. This gives at most
\(\prod_{\ell\mid\operatorname{den}a}
 O_d(1+v_\ell(\operatorname{den}a))\) choices, subpower by
polynomial height. Local root choices without mismatch are
also bounded per prime. The polynomial-height assumption on
the actual integers and on \(a\) gives only \(O(\log M)\)
real dyadic scales above the short range. For each real scale
there is a bounded root and root-count choice. The choices are
chart data and integer residues, **not** a list over the
moduli \(m\). This proves (1).

## 2. Application to the actual native square mark

Use the [fixed rational inverse coordinate](even-degree-nine-integral-parameter-square-contact.md):
\(r=D u\in\mathbb Z\), of polynomial size, on all smooth
actual plane quotient points of a fixed chart. The genuine
polynomial \(F(r)=t^2\) has degree nine, polynomial height,
integer values, and \(H\ll M^2\). At a chart-good prime
\(p\), a true regular native square match with the
same parameter residue modulo \(p\) gives
\(p^2\mid r'-r\) by the
[simultaneous regular lifting argument](even-degree-nine-chart-good-residue-cut.md).
The prime is coprime to the denominator of the leading
coefficient of \(F\). The case \(r'=r\) is the same
actual signed triple: the opposite sign of \(t\) cannot
match the regular unit \(t\) modulo \(p^2\).

Now \(K\asymp Q^2\gg M^{1/2}\) and
\(H^{2/9}/K\ll M^{4/9}/M^{1/2}\).
The lemma therefore selects \(O_\eta(M^\eta)\) exceptional
parameter values **in the entire actual chart**,
independently of the native \(p\) and independently of
the first source parameter. The two possible signs give
only a constant increase. Each such marked pair has one
exceptional endpoint. Orient the other endpoint as the
first actual triple, or choose either if both are
exceptional. Its true chart comes from the
[bounded chart list through an actual triple](one-place-elliptic-triple-incidence.md).
For each selected chart there are only \(O_\eta(M^\eta)\)
choices of the exceptional endpoint, and the prime now
attaches by divisors of a nonzero real root gap.
The already paid proper exceptional first-triple locus
can be used in either orientation. Singular plane
quotient points and bounded-point charts are charged by
their bounded direct lists, not by rational inversion
at a singular point. This proves the absolute
\(O_\eta(M^\eta n^3)\) bound for this sector.

At chart-good primes with different parameter residues,
the [earlier resultant attachment](even-degree-nine-chart-good-residue-cut.md)
already gives the same bound. Thus the present proof
removes the **whole chart-good contribution** for a
genuine even-\(t\) rational degree-nine quotient, even
when the rank or real/local shape varies. For this step
one could also use the genuine physical degree-four
polynomial \(z(r)\) with \(H\ll M\); that gives bounded
ratio \(H^{2/4}/Q^2\) at the critical band rather than the
power margin from \(t^2\).

With the [all-amplitude fixed-prime theorem](even-degree-nine-all-amplitude-fixed-native-prime.md)
and [its pure-field-axis extension](even-degree-nine-fixed-native-prime-pure-axes.md)
paying the bounded list of chart-bad primes, the entire
shared regular native square-contact count in the
true **pure noncube even-\(t\) degree-nine chart**
is \(O_\eta(M^\eta n^3)\); **nonflat and positive rank
do not make any exception here**. The cube scoreclass is
already covered by the [fixed-score-class norm count](even-degree-nine-linear-reciprocal-b-axis-closure.md).
This does not assert
a lower bound on how many arbitrary exact collisions
choose this shared chart, and does not treat a genuine
nonzero shear or the general scalar eighth moment.

[Exact rational-root and local-product regression](../experiments/adelic_polynomial_spacing_checks.py).
