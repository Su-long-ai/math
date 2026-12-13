# Fifth-to-fourth-scale true two-chord receivers from integer pair-sum divisibility

**Proved receivers for the two genuine directions; the requisite labels are
not supplied.** We count genuine integer rectangles from
[the two-axis supply](../checkpoints/original-two-genuine-chord-directions.md),
with both axis differences nonzero, unequal up to sign, and occurring as
actual one-root score differences. Heights are polynomial in \(n\);
write \(L=n^{o(1)}\) for fixed-degree divisor and height losses. No old
prime or uniqueness of a lift from a residue is needed.

## 1. The actual twelve-slot record

After the fixed integer depression and rescaling of the cubic, use
\(g(x)=x^3+\kappa x\) and positive actual transformed roots on a large
monotone shell. A negative shell can be reflected. There are four
actual ordered binary pairs at each record, indexed by the four
corners, with root sums \(U_i\), signed root differences \(r_i\),
and scores \(Z_i\). Thus
\[
                         4Z_i=U_i(U_i^2+3r_i^2+4\kappa).              \tag{1}
\]
All \(U_i>0\). Restrict to proper original octets, so in particular
\(r_i\ne0\); the external witnesses may repeat, but need not do so.
The two prescribed witness pairs provide four true roots \(a_1,a_2\)
and \(b_1,b_2\) with
\[
 Z_{ij}=W-\alpha_{ij},\qquad
 \alpha_{ij}=g(a_i)+g(b_j).
\]
The known true axis values are, up to the chosen signs, \(h\) and \(k\).
The six pairwise score differences are among
\(\pm h,\pm k,\pm(h+k),\pm(h-k)\) and are all nonzero.
For each actual octet the witness multiplicity is at most \(L\).
For each witness quadruple and one prescribed true corner score the
remaining three scores are fixed; their genuine binary decompositions
cost at most \(L\). These are true integer statements.

## 2. Early pair-sum ratios and the degenerate conic

For any two different corners \(i,j\) let \(v=Z_j-Z_i\ne0\).
An early supplied rational ratio \(U_j/U_i=a/b\), in lowest terms,
gives \(U_i=bt,U_j=at\) with \(t\mid4v\) by (1). Thus a ratio gives
at most \(L\) possible ordered pairs \(U_i,U_j\). More generally,
suppose the two sums themselves have already been specified.
Then (1) forces
\[
 U_j r_j^2-U_i r_i^2=C,\qquad
 3C=4v-(U_j^3-U_i^3)-4\kappa(U_j-U_i).                                \tag{2}
\]
If \(C\ne0\) this equation has at most \(L\) solutions of the original
polynomial height, **uniformly** in the two sums. To see this evaluate
\[
 X^2-U_iU_jY^2=U_j C,\qquad X=U_jr_j,\quad Y=r_i.
\]
If \(U_iU_j\) is a square, ordinary factorization gives the bound.
Otherwise write it as \(d e^2\) with \(d>1\) squarefree. The algebraic
integer \(X+eY\sqrt d\) in the real quadratic field has fixed nonzero
norm \(U_jC\), so there are at most \(\tau(|U_jC|)^2\) possibilities for
its principal ideal, uniformly in the field. This follows from ideal
factorization, with at most two distinct prime ideals over any rational
prime. Generators of one principal ideal differ by a unit. Both absolute
embeddings of the original generator are at most polynomial height,
and bounded below by the reciprocal of a polynomial height by its
nonzero integer norm. At most \(O(\log(3M))\) units can relate such
generators: any nontrivial real quadratic unit of absolute value
strictly greater than one is at least the golden ratio, by its
integral trace and norm \(\pm1\). This proves the uniform claim.
There is no field-dependent constant or deleted nonsplit case.

If \(C=0\), do **not** attempt a uniform fixed-\(U_i,U_j\) bound. Instead
pay all such records globally, even without any early ratio. Choose
the first genuine binary pair in at most \(n^2\) ways. Its
\(U_i r_i^2\) is a nonzero polynomial-height integer. Equation (2)
now prescribes that same \(U_j r_j^2\); ordinary divisors give at most
\(L\) choices for \(U_j,r_j\), hence for the second genuine binary pair.
Their score difference determines one of \(h,k,h+k,h-k\) with sign.
Choose the other free axis witness pair in at most \(n^2\) ways.
The known difference then determines the remaining axis exactly; its
witnesses have at most \(L\) choices by the true cubic chord bound.
Finally the other corner scores and their binary decompositions
are forced up to \(L\). Thus all degenerate records, for any of
the six pairs of corners, cost at most \(Ln^4\). This also proves the
degenerate bound for opposite corners where the known difference
need not itself be a one-root chord.

Combining the two cases: for each witness quadruple choose at most
\(J\) exact rational ratios, with any choice of the affected two
corners, **before seeing those corner pairs**. The covered proper
true records are at most
\[
                              L(J+1)n^4 .                           \tag{3}
\]
The same is true for an equally small menu of ordered pairs of
specified sums. To count at \(C\ne0\), one of the actual solutions
to (2) determines \(W\) from its binary score, after which the whole
record has fibre at most \(L\).

## 3. A genuinely joint, multiplicative receiver with an unknown centre

The two axes together give a more flexible receiver. Fix the four
witnesses as above and define the nonzero polynomial-height integer
\[
                       B=\prod_{i<j}4(\alpha_j-\alpha_i).
\]
If a prime \(\ell\nmid B\) divides \(U_i\), it cannot divide any
other \(U_j\): by (1) it would then divide their true score difference
in \(B\). Also \(W\equiv\alpha_i\bmod\ell\). This gives the following
criterion for a supplied integer polynomial equation
\(F(U_1,U_2,U_3,U_4,W)=0\), chosen from an early, witness-wise menu.
Assume the coefficients and degrees have fixed polynomial-height
and bounded-degree controls, respectively. For at least two different
indices \(i\), require
\[
                F\big|_{U_i=0,\ W=\alpha_i}
                    = c_i\prod_{j\ne i}U_j^{m_{ij}},\qquad c_i\ne0.   \tag{4}
\]
Constant monomials are allowed. Then every prime divisor of the
two indicated \(U_i\)'s divides the fixed nonzero \(B\prod c_i\).
Otherwise reducing at such a prime makes (4) a nonzero monomial in
units. This argument does not know \(W\) in advance.

There are only \(M^{o(1)}\) possibilities for a positive integer
\(U\ll M\) whose prime divisors all divide a fixed nonzero
\(N\ll M^{O(1)}\), uniformly in \(N\). For every fixed small
\(\epsilon>0\), the number is at most
\[
             O(M^\epsilon)\prod_{p\mid N}(1-p^{-\epsilon})^{-1}.
\]
The logarithm of the product is \(o(\log M)\): primes up to
\(\sqrt{\log M}\) contribute \(O_\epsilon(\sqrt{\log M})\),
and each of the other \(O(\log M)\) primes contributes
\(O_\epsilon((\log M)^{-\epsilon/2})\).
It follows from (4) that the two needed sums each have an \(L\)-size
menu, and (2)--(3) again bound all records by \(L(J+1)n^4\).

This criterion includes any exact prescribed multiplicative monomial
value of the raw pair sums involving at least two of them, after
clearing negative exponents. For instance the horizontal ratios
can be equal without either ratio being prescribed: the single
cross product condition \(U_{11}U_{22}=U_{12}U_{21}\) suffices.
All three pairings of four indices are covered, as are rational
reciprocal equations
\[
                       \sum_i \frac{c_i(W)}{U_i}=c_0(W)
\]
with two or more coefficients \(c_i(\alpha_i)\ne0\), by clearing the
denominators. Coefficients can vary with the witness quadruple.
A coefficient \(c_i(W)=Z_i=W-\alpha_i\) alone has zero boundary and
**does not** satisfy (4). By contrast the use of the *other corner's*
score \(Z_j\), \(j\ne i\), as numerator gives the nonzero true value
\(\alpha_i-\alpha_j\) at that boundary. Such crossed reciprocal
relations genuinely use both actual axes and all true corner score
differences. A congruence of these expressions at one old prime
is not the exact equation and is not paid by this argument.

## 4. Equality of the two actual one-block-swap secants, with no given parameter

For any of the six pairs of corners, form two genuine four-root owners
with the common *integer* score \(W\): append to each corner binary
pair its own row and column witnesses, in that corresponding order.
Consider the actual affine line from the first owner to the second,
and the second line obtained by interchanging **only** the two corner
roots in the target owner. Whenever both genuinely have finite third
parameters, equality of those two parameters is a necessary condition
for the polynomial condition proved below. The number of actual
proper two-axis records with this equality is
\[
                                  \boxed{Ln^4}.                     \tag{5}
\]
The common value is entirely unknown; no early ratio or supplied
equation is used in this section. This is the corresponding-role swap
for a common-\(W\) recut; it is not the swap of both binary blocks
or a statement of equality at a prime.

### Physical parameter and its denominator

Write \(P,Q\) for the two actual owners. With the parameter \(t\) on
\(P+t(Q-P)\), let
\[
 A(P,Q)=\tfrac13\sum_{\nu=1}^4 g'(P_\nu)(Q_\nu-P_\nu),\qquad
 C(P,Q)=A(Q,P).
\]
The coefficient of \(t^3\) in \(\sum g(P+t(Q-P))-W\) is \(3(A-C)\),
by expanding at both ends and using the exact equality of their
integer scores. If \(A-C\ne0\), its third parameter is
\(\lambda=A/(A-C)\), by factoring \(3(A-C)t(t-1)(t-\lambda)\).
It is nonendpoint and transverse precisely when \(\lambda\notin\{0,1\}\).
This reads the actual affine third point, not an independent field
choice. If \(A-C=0\), the line has no such finite third parameter
(or is contained); we do not divide at that exception.

In the following let \(A,C\) instead denote the **even** parts of
these two polars under the target-corner swap. Write \(U,V\) for the
source and target corner raw sums and \(r,r'\) for the raw differences.
The corresponding two pairs of polar readings are
\[
 A_\pm=A\pm Urr'/2,\qquad C_\pm=C\pm Vrr'/2.
\]
Indeed the odd part of the binary \(\sum P_\nu^2Q_\nu\) is precisely
\(Urr'/2\). With both finite parameters equal, cross-multiplication
gives \(AV=CU\), since \(rr'\ne0\). Below we count this **larger**
algebraic set without requiring denominator or endpoint exceptions
to be reversible. If both denominators vanish, \(U=V\) follows
by subtracting them, already paid by §2. If just one vanishes,
one cannot claim a finite equality. If a line is contained, its two
individual polars vanish; then \(AV=CU\) still holds on this larger
set, and the same upper bound applies to that contained case.

### An exact difference menu, before seeing either corner

Let \(a_1,a_2\) and \(b_1,b_2\) denote the **two corresponding witness
slots** of the chosen source and target owners in this paragraph
(not the row/column notation in §1). Put
\[
 \eta_j=b_j-a_j,\qquad
 P_0=\sum_j\eta_j^3,\quad Q_0=\sum_j a_j\eta_j^2,\quad
 R_0=\sum_j(a_j^2+\kappa/3)\eta_j,\quad
 h_0=\sum_j(g(b_j)-g(a_j))=3R_0+3Q_0+P_0.
\]
At least one \(\eta_j\) is nonzero, so \(Q_0>0\). Let \(Z\) be the
source binary corner score. The target binary score equals \(Z-h_0\).
Here \(h_0\ne0\) because the four corner scores are distinct. If one
allows opposite unsigned axes, the \(h_0=0\) diagonal exception is
still \(Ln^4\): the two opposite corner labels then coincide and
the other two sum to twice that label, so the binary count is at
most \(\sum_z R(z)^2 \sup (R*R)\le T_4^2\), with witness fibre \(L\).
For adjacent corners \(h_0=0\) is a forbidden zero axis.

The exact even polars are
\[
 \begin{aligned}
 A&=U^2V/6+ZV/(3U)+2\kappa U/3-Z+R_0,\\
 C&=V^2U/6+(Z-h_0)U/(3V)+2\kappa V/3-(Z-h_0)-R_0-2Q_0-P_0.
 \end{aligned}
\]
The binary form follows from (1); the remaining polar is the true
witness change, after subtracting its contribution at the same
integer level. Put \(m=V-U\). Then \(AV=CU\), after multiplication
by \(3UV\), is exactly
\[
             Zm^3=U(-P_0 U^2+3Q_0 mU-3R_0m^2).                     \tag{6}
\]
For \(m=0\) use the ratio-one case of §2.
Otherwise write \(U=t u,V=t v,\ (u,v)=1\), and \(D=v-u\ne0\).
Then \(t\mid4h_0\) by (1). Cancel \(t^3\) from (6) and reduce
modulo \(D\). If \(P_0\ne0\), then \(D\mid P_0\) since \((u,D)=1\).
If \(P_0=0\), cancel one \(D\) first to get \(D\mid3Q_0\ne0\);
note \(3R_0\in\mathbb Z\). Thus \(m=tD\) has just \(L\) choices
from the fixed witnesses. No slope or actual corner was fixed
to get this integer menu.

### The two conics and their exceptions

Divide (6) by \(U\) and apply (1). The first corner must lie on
\[
        3r^2=-(1+4P_0/m^3)U^2+12Q_0 U/m^2-12 R_0/m-4\kappa.         \tag{7}
\]
Upon reversing, the second has the same equation with
\[
     (m,P_0,Q_0,R_0)\longmapsto
            (-m,-P_0,Q_0+P_0,-R_0-2Q_0-P_0).
\]
If the leading coefficient is nonzero and the quadratic polynomial
in (7) has nonzero discriminant, there are at most \(L\) actual
solutions in polynomial height. For details, clear denominators
to write \(L_0r^2=A_0U^2+B_0U+C_0\), \(A_0\ne0\), and use
\[
 (2A_0U+B_0)^2-4A_0L_0r^2=B_0^2-4A_0C_0\ne0.
\]
A square coefficient is paid by factoring; otherwise the ideal and
unit count from §2 works uniformly, for real or imaginary quadratic
fields. In the imaginary case the unit group has bounded order.
It suffices that **one** of the two conics is nondegenerate, since
that corner fixes \(W\) from (1) and the other corners then cost
\(L\) by the true binary divisor bound.

Up to a nonzero scalar, the first discriminant is
\(\Delta=9Q_0^2-(m^3+4P_0)(3R_0+\kappa m)\).
The second minus the first is
\[
                    -3(2Q_0+P_0)(m^3+P_0).
\]
Here \(2Q_0+P_0=\sum_j\eta_j^2(a_j+b_j)>0\).
If both discriminants are zero, then \(m^3+\eta_1^3+\eta_2^3=0\).
In an opposite-corner recut both witness changes are nonzero. Fix
the first witness pair in \(n^2\) ways. For its nonzero \(\eta_1\),
ordinary factorization of \(m^3+\eta_2^3=-\eta_1^3\) gives \(L\)
possibilities for \((m,\eta_2)\). The other starting witness has
\(n\) choices, so these exceptional quadruples and their \(m\)'s
number at most \(Ln^3\). A nonzero conic in the two actual corner
roots has at most \(O(n)\) grid points (fixing one coordinate,
with the bounded wholly-zero slices accounted for). This gives
the same \(Ln^4\) bound. In an adjacent recut one witness is unchanged,
so this degeneracy gives \(m=-\eta\) for the other change. Equation
(7) becomes \(r^2=(U+2a)^2\), with \(a\) the changing source witness.
One corner root would equal \(-a\), outside the positive shell.

Finally, if the common leading coefficient of the two conics is
zero, then \(m^3=-4P_0\). In an adjacent recut this is impossible
because it would give a rational cube root of \(4\). For opposite
corners fix the first nonzero witness change by choosing its ordered
pair in \(n^2\) ways. The equation \(m^3+4\eta_2^3=-4\eta_1^3\)
has at most \(L\) solutions of the permitted height: in the fixed
cubic field \(\mathbb Q(\sqrt[3]{4})\), the algebraic integer
\(m+\sqrt[3]{4}\eta_2\) has that fixed nonzero norm. Ideals of this
norm are at most \(\tau(|4\eta_1^3|)^3\); all archimedean absolute
values are of polynomial height and reciprocal polynomial height.
Generators of an ideal differ by units and the fixed field has
unit rank one, so at most \(O(\log(3M))\) of them meet these bounds.
Choose the other starting witness in at most \(n\) ways. This gives
at most \(Ln^3\) exceptional witness-and-\(m\) assignments, and
the resulting nonzero conic has at most \(O(n)\) original
root pairs per assignment. Again this costs \(Ln^4\).

This proves (5) for adjacent and opposite physical common-\(W\)
recuts. It compares a pair of exact rational parameters on those
records and makes no assertion that equality is supplied by bottom
saturation or by modular matching.

The output count is a receiver, not a structural decomposition.
In the bottom-saturated lower supply the two chord directions
are genuine, but no early monomial or reciprocal relation is known
to capture a sufficient fraction of them. None of the bounds alone
settles the unrestricted eighth moment. No computation is used
in this proof.
