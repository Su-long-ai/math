# Arbitrary rational square forecasts and their one constant-sum branch

**A relative marked cut at the fifth-power affine record, not a generic
forecast or proof of the scalar moment bound.** Extends the
[five-anchor quadratic forecast](ordinary-square-curve-cuts-at-fixed-cubic-level.md#3-a-five-anchor-quadratic-forecast-without-an-a-priori-fixed-curve)
to any fixed-degree rational graph \(Q=G(H)/K(H)\).
The only additional exact branch is a single expressly described cubic
graph with constant true two-root ordinary sum. A large-gcd real-root
phase bound and Hensel completion also handle this branch on an affine
record. No hypothesis of equidistribution across native labels is used.

Let the actual normalized coordinate be \(w=\rho x+\sigma\) for
\(x\in A\subset[1,M]\), with \(\rho,\sigma\in\mathbb Z\),
\(\rho\ne0,\ \gcd(\rho,\sigma)=1\).
Use the primitive odd integer score \(P(w)=\alpha w^3+\beta w\),
\(\alpha\ne0,\gcd(\alpha,\beta)=1\), with all the data of polynomial
height in \(M\). Dividing the usual integer depression coordinates
by their common affine content and clearing the resulting rational
linear coefficient gives this form for every fixed integral cubic,
also for the polynomial-height affine records.
For root sums work on a common positive \(w\)-piece: partition by sign,
take a large piece by eighth-norm Minkowski, and negate all \(w\)'s
if needed, leaving the score equalities unchanged. Zero \(w\) costs
one fixed-root family. Signs of \(P(w)\) themselves may vary.

## 1. Two simultaneous integer values determine the rational graph obstruction

Fix four actual source roots, prescribing a nonzero score \(d\) of the
other block \((a,b;c,e)\), and expose its one actual negative root \(c\)
(the fifth true anchor). All coordinates in this block are now in
normalized \(w\) units. Write
\[
 H=a+b-c-e,\quad Q=a^2+b^2-c^2-e^2,\quad
 D_c(H)=d-P(c+H)+P(c),\quad L_c(H)=H^2+2cH .
\]
The exact signed triple identity is
\[
 R_c=Q-L_c(H)=-2(a-e)(b-e)\ne0,\qquad
           3\alpha(a+b)R_c=2D_c(H).
\]
This is not the full resultant; it is a specified product of two true
cross gaps. Fixed \(R_c,d,c\) gives \(M^\eta\) actual completions by
factoring those gaps and then solving a genuine cubic in their common
translation, as in the previous note.

The reducible branch of \(D_c\) is globally \(O(M^\eta n^5)\), independent
of the forecast lists. Indeed it gives a rational root \(H_0\) whose
denominator divides \(\alpha\) (degree three). Then
\[
 d=P(c+H_0)-P(c)\ne0.
\]
Putting \(u=\alpha(c+H_0),v=\alpha c\) makes this the exact
binary difference of \(u^3+\alpha\beta u\) and \(v^3+\alpha\beta v\),
at the known nonzero level \(\alpha^2d\). Hence only divisor-many
actual \(c\)'s per complete first block occur. Choose one remaining
actual root and finish a binary cubic difference. Even if that difference
is zero, distinct roots force the definite binary norm
\(\alpha(u^2+uv+v^2)=-\beta\), giving the same divisor bound.

On the remaining exposures \(D_c\) is irreducible over \(\mathbb Q\).
Let \(T_0(H)\) be any supplied rational function of bounded degree and
polynomial coefficient height, with nonzero denominator at the tested
\(H\)'s, and suppose \(Q=T_0(H)\). Define the two rational functions
\[
 R(H)=T_0(H)-L_c(H),\qquad U(H)=2D_c(H)/(3\alpha R(H)).
\]
Actual values of **both** \(R(H),U(H)\) are integers, with \(R(H)\ne0\);
the identically zero \(R\) graph has no real distinct tuple. If either
reduced rational function has a nonconstant denominator, each allowed
integer \(H\) makes that denominator divide a fixed nonzero resultant
after clearing common scalar denominators. There are divisor-many
denominator values and boundedly many \(H\)'s per such value.
Each fixed \(H,Q,d,c\) has its now fixed true \(R_c\) and thus only
divisor-many completions.

If both are polynomials, their product is a nonzero constant times
the irreducible cubic \(D_c(H)\). One is constant. A constant \(R\)
again gives the actual double-gap completion. The **only possible
additional branch** is a constant \(U=u_0=a+b>0\), and its graph is
precisely
\[
                T_0(H)=L_c(H)+\frac{2D_c(H)}{3\alpha u_0}.
\]
This includes every rational reparametrization of the same graph.
Thus all other rational graphs give a uniform \(M^\eta\) partner
triple per five anchors, without a bounded-degree-two limitation.
A finite list of \(J\) such nonexceptional graphs costs
\(O(M^\eta(1+J)n^5)\) globally, plus no assumption on the distribution
of the selected defect labels. This statement neither asserts that
the constant-sum branch is always thin pointwise nor that such graphs
are automatically present.

## 2. The constant-sum branch: precise effective modulus

At fixed five anchors and fixed \(u_0=a+b>0\), put \(L=d+P(c)\).
Since \(P(a)+P(b)=u_0[\alpha(u_0^2-3ab)+\beta]\),
the remaining real root must satisfy
\[
                      P(e)\equiv -L\pmod {u_0}.
\]
For each \(e\) the pair \((a,b)\) then has bounded multiplicity:
their fixed sum and score determine \(ab\) since \(\alpha u_0\ne0\).
Let
\[
 \Delta_0=4\beta^3+27\alpha L^2,\qquad
 B(e)=(3\alpha e^2+\beta)^2(3\alpha e^2+4\beta).
\]
The exact identity \(B(e)=4\beta^3+27\alpha P(e)^2\) shows
\(B(e)\equiv\Delta_0\bmod u_0\). The case \(\Delta_0=0\) permits
only boundedly many actual \(c\)'s for a fixed first block, since
the allowed \(L\)'s are a bounded list; the previous free root and
binary completion gives global \(O(M^\eta n^5)\). Assume now
\(\Delta_0\ne0\), and put \(g_0\) equal to the prime-to-\(\alpha\)
part of \(\gcd(u_0,|\Delta_0|)\).

The roots of this cubic congruence are in
\(M^\eta\) integer progressions of pitch at least \(u_0/g_0^2\).
At a prime power \(\ell^j\parallel u_0\) dividing \(\alpha\), the
derivative is a unit modulo \(\ell\) and the reduction is linear, so
there is at most one full-depth lift. Otherwise let
\(b=v_\ell(\Delta_0)\). The resultant of \(P(X)+L\) and its
derivative has valuation \(b\) (the extra factor of the leading
coefficient is a unit). If \(j>2b\), Bézout bounds the derivative
valuation at an admitted \(e\) by \(b\); strong Hensel then puts it
within \(\ell^{j-b}\) of one of at most three exact \(\ell\)-adic
roots. If \(j\le2b\), the coarse degree-three root lemma gives at most
three classes of pitch \(\ell^{\lceil j/3\rceil}\); this loses no
more than \(2\min(j,b)\) in the exponent of the pitch.
CRT gives the claimed pitch and divisor-sized number of classes,
including bad primes. The coarse root lemma follows by Lagrange
interpolation at four roots distinct modulo \(\ell^{\lceil j/3\rceil}\);
their denominator valuations are then \(<j\), contradicting
primitivity of the polynomial.

As \(u_0\) is a sum of two actual affine roots,
\(\gcd(u_0,\rho)\mid2\); in the original \([1,M]\) coordinates the
pitch decreases by at most a factor two. Hence the constant-sum
graph has the explicit bound
\[
                   M^\eta\bigl(1+M g_0^2/u_0\bigr)          \tag{1}
\]
per five anchors. This is absolute under the stated height and
actual-sum conditions; no affine record has yet been used.

## 3. Large same-sign sum/derivative gcd is negligible at the affine record

Here we use the
[fifth-power affine record setup](extremal-affine-long-primitive-reduction.md):
\(T\ge n^{5+\delta}\), \(n\ge M^{\sigma_0}\), norm height exponent
\(\epsilon_0>0\). In particular a real root subset of size \(m\) in
an arithmetic progression of index diameter \(O(1+M/l)\) has eighth
norm to the eighth power
\(\ll (T/n^5)\,m^5\min(M,l)^{-\epsilon_0}\).
The constants or a subpower factor also cover restricting to a fixed
number of large sign pieces as above. We prove a relative deletion,
not an unconditional count on all inputs.

Consider the event that for two specified actual positive-sign slots
\(a,b\) and any third specified slot \(e\), a divisor \(g\ge G=M^\gamma\)
coprime to \(\alpha\) divides both \(a+b\) and \(B(e)\).
All three are actual affine roots and all retained \(w\)'s are positive.
Exclude \(B(e)=0\), a bounded fixed-root family of cost \(O(M^\eta n^5)\)
by the simple fourth moment and a seven-root Fourier coefficient.
Define the two Fourier sums with the original real root weights:

* \(H_g(\theta)\) sums the **ordered** true pairs with \(g\mid a+b\),
  in phase \(e(\theta(P(a)+P(b)))\), and \(b_g\) is its raw pair count.
* \(E_g(\theta)=\sum_{e:\ g\mid B(e)}e(\theta P(e))\), of population \(m_g\).

We only need \(g\)'s with \(b_g>0\), so \(\gcd(g,\rho)\mid2\).
Divisors of each nonzero actual \(a+b\), and of each nonzero actual
\(B(e)\), give
\[
                 \sum_g b_g\ll M^\eta n^2,\qquad
                 \sum_g m_g\ll M^\eta n .
\]
Once fixed and positive \(w\) is used there is no zero-sum gap in
the first statement, even in a pair enlargement.

For any such \(g\) the actual roots in one \(w\)-residue class modulo
\(g\) lie in one progression with pitch \(\ge g/2\) in the original
coordinates. Therefore if \(m_r\) is the actual size of a \(w\)-row,
\[
 \|H_g\|_4\ll M^\eta (T/n^5)^{1/4}
            \min(M,g)^{-\epsilon_0/4}\sum_r(m_rm_{-r})^{5/8}.
\]
Indeed \(H_g=\sum_r F_rF_{-r}\) on the real row phases; apply
Minkowski and the local eighth estimate to each product.
Interpolation between \(\sum_r\sqrt{m_rm_{-r}}\le n\) and
\(\sum_r m_rm_{-r}=b_g\) gives
\((\sum_r(m_rm_{-r})^{5/8})^4\le n^3 b_g\).
Take \(0<\gamma<1\), so
\[
                       \sum_{g\ge G}\|H_g\|_4^4
                                  \ll M^\eta T G^{-\epsilon_0}.
\]
The coefficient of \(|H_g|^2\) at nonzero integer \(t\) is supported
on \(g\mid t\): \(P\) is odd and the true ordered pair sums are zero
modulo \(g\). At each nonzero \(t\), Cauchy in the divisor labels
therefore controls the squared norm of their sum by the preceding
sum of norms times \(M^\eta\). The zero coefficient is
\(\sum_g\int|H_g|^2\ll M^\eta \sum b_g\ll M^\eta n^2\).
For this last inequality, a fixed signed same-side score
\(P(a)+P(b)\ne0\) is divisorial by its true positive divisor \(a+b\).
A zero pair score with \(a+b>0\) instead gives a fixed definite
Eisenstein norm, also divisor-many. Thus with \(Y=\sum_g|H_g|^2\),
\[
                        \|Y\|_2\ll M^\eta(n^2+\sqrt T\,G^{-\epsilon_0/2}).
\]

For \(E_g\), use the normalized polynomial \(B(\rho X+\sigma)\)
of degree six. Its leading coefficient is \(27\alpha^3\rho^6\).
For each prime of \(g\), the common polynomial coefficient valuation
is bounded: \(\ell\nmid\alpha\) by selection; if \(\ell\mid\rho\)
then \(\ell=2\), and either \(v_2(\rho)=1\) (leading valuation 6),
or \(4\mid\rho\) and \(v_2(g)\le1\) since
\(a+b\equiv2\sigma\bmod4\). At \(\ell=3\) otherwise the leading
valuation is 3, and at other primes it is zero.
After stripping those bounded fixed powers of 2 and 3, the same
Lagrange root lemma in degree six puts the actual original roots of
\(g\mid B(w)\) into \(M^\eta\) progressions with pitch
\(\gg g^{1/6}\). The factor implicit here is absolute.
Minkowski on their eighth norms and the record height gain give
\[
 \|E_g\|_8^2\ll M^\eta(T/n^5)^{1/4}G^{-\epsilon_0/24}m_g^{5/4}.
\]
Use \(m_g^{5/4}\le n^{1/4}m_g\) and \(\sum m_g\ll M^\eta n\).
For \(Z=\sum_g|E_g|^2\) this yields
\(\|Z\|_4\ll M^\eta T^{1/4}G^{-\epsilon_0/24}\).

The expanded three-root marked phase \(V=\sum_g H_g\overline{E_g}\)
has nonnegative coefficients. It contains all actual configurations
with the indicated signs (replace \(\overline{E_g}\) by \(E_g\)
if the third sign is positive; the estimates are unchanged).
Pointwise \( |V|^2\le YZ\). Hölder against the five other actual
root sums therefore gives the original marked count
\[
  \ll T^{5/8}\|Y\|_2^{1/2}\|Z\|_4^{1/2}
  \ll M^\eta T G^{-\epsilon_0/48}=o(T)
\]
with a fixed margin and a sufficiently small intermediate loss.
The ratio \(n^2/\sqrt T\) in \(Y\) is already power-small.
This proves the required large-gcd deletion by real root supports,
even if the bad obstruction is concentrated at a prime power.

## 4. Relative rational forecast cut at the original positive scale

Remove actual roots with \(|w|\le M^{1-\gamma}\) by the one-short-root
height cut at the affine record; this is a short interval of original
root coordinates because \(|\rho|\ge1\). Then every genuine
\(a+b\ge M^{1-\gamma}\) on the selected positive piece.
If an actual constant-sum completion has
\(g_0\ge M^\gamma\), it lies in the intrinsic large-gcd family of §3
because \(g_0\mid B(e)\) at an actual congruence solution.
All other constant-sum completions satisfy
\(Mg_0^2/u_0\ll M^{3\gamma}\) in (1).

Thus at the original distinct-root affine-record scale, arbitrary
\(J\) known bounded-degree rational graphs after five actual anchors
cost \(O(M^{3\gamma+\eta}(1+J)n^5)\) apart from intrinsic \(o(T)\)
families and the already bounded reducible/zero-discriminant
exceptions. With any fixed margin \(J\le n^{\delta-\xi}\), choose
\(\gamma>0\) and the losses much smaller than \(\sigma_0\xi\);
the entire marked sector is negligible. Both orders of the two
real sign blocks can be used. This argument is not a smaller
locked-\(q\) relative prune: the critical height gains were compared
against the original \(T\). Nor has any such rational graph or short
menu been forced for generic excess. The underlying unrestricted
fixed-score and total moment assertions remain open.

## 5. A true-resultant rational forecast after five anchors

There is a second relative record theorem with the same quantifiers:
every bounded-degree rational graph of
\(\mathscr R=T_1(H)\), where
\(\mathscr R=(a-c)(a-e)(b-c)(b-e)\) is the actual resultant,
can likewise be absorbed at the original fifth-power record scale.
This uses the genuine third-root primitivity below; it does not
require equality of the original two resultants.

If \(T_1\) has nonconstant reduced denominator, the actual integer
\(\mathscr R\) forces its denominator to divide a fixed eliminant,
and \(H,\mathscr R,d\) are then available in divisor-size lists.
Fixed \(d,\mathscr R\) pins all block roots up to divisor factors and
a quadratic translation as in the
[fixed resultant proof](fixed-resultant-shapes.md).
Otherwise \(T_1(H)\) is polynomial. Since
\(R_c=-2(a-e)(b-e)\) divides \(2\mathscr R\) and \(2D_c(H)\),
if \(D_c\) and \(T_1\) are coprime the same fixed resultant argument
supplies only divisor-many true double-gap labels \(R_c\).
The reducible \(D_c\) case was already removed independently of the
forecast. In the last case \(T_1(H)=D_c(H)S(H)\) is a polynomial
multiple; it is nonzero since the actual resultant is nonzero.
Use the exact identities
\[
 P_c=(a-c)(b-c),\qquad \mathscr R=-R_c P_c/2,\qquad
                  2D_c(H)=3\alpha(a+b)R_c.
\]
Cancelling the true nonzero \(R_c\) gives
\[
                        P_c/(a+b)=-3\alpha S(H).
\]
Thus if \(K_0\) clears the denominators of the fixed polynomial
\(3\alpha S\), the actual integer \(u_0=a+b\) divides \(K_0 P_c\).
In particular \(u_0/\gcd(u_0,|P_c|)\) divides \(K_0\).

The intrinsic event \(\gcd(a+b,|P_c|)\ge G=M^\gamma\) is
negligible at the original affine record scale. In fact at least
one of \(\gcd(a+b,a-c)\) and \(\gcd(a+b,b-c)\) is at least
\(G^{1/2}\). At such a modulus \(g\) the three actual normalized
roots \(a,b,c\) are equal up to signs, with \(a+b\equiv0\bmod g\).
Apply the
[absolute three-root orbit estimate](record-absolute-mark-primitivity.md#2-overlapping-absolute-matches)
to the **actual \(w\)-residue orbits** rather than the score
residue orbits. Here are the checks for that substitution.
A true distinct pair in an active \(w\)-orbit supplies a divisor
of its nonzero absolute sum or difference, so the total quadratic
orbit populations still have divisor-size times \(n^2\) budget.
On these orbits the normalized scores \(P(w)\) also agree up to
signs because \(P\) is odd. Thus at fixed signed subtotal of a
light-marked triple, expose one real anchor and use the same
nonzero anchor-shifted score to attach \(g\), then complete a
fixed binary score. Its zero shifted term has at most three
actual anchor choices, and the true nonzero root sum or gap
supplies \(g\). In the heavy orbit norm argument, form the two
separate ordinary \(w\)-row phases in each orbit: each even
phase from a single such row has nonzero frequencies divisible
by \(g\), as in the cited proof. All genuine moduli here divide
\(a+b\), so \(\gcd(g,\rho)\le2\); each actual \(w\)-row therefore
has progression pitch \(\ge g/2\) in the original coordinates.
This gives at least the same local height gain in that
argument, without needing an inverse for a drifting score
normalization modulo \(g\). These are precisely the population,
light far-score, nonzero frequency and local-height inputs of
the absolute-overlap proof. They give a fixed power relative
saving for every fixed \(\gamma>0\). Equal-score head issues
can also be avoided there by a common sign-score/injective
piece (bounded partition of a polynomial with fixed degree),
or the zero-pair Eisenstein norm as above.

On the rest, \(u_0\) ranges over at most \(M^{\gamma+\eta}\)
actual integers (small gcd times a positive divisor of the known
\(K_0\)). Delete the intrinsic derivative-gcd family in §3, and the
short-root family in §4, as before. For each prescribed \(u_0\)
inequality (1) then gives \(M^{3\gamma+\eta}\) real completions.
The total for \(J\) forecast graphs is
\(O(M^{4\gamma+\eta}(1+J)n^5)\) outside the intrinsic \(o(T)\)
families. Choosing \(\gamma\) with fixed margin gives a relative
deletion for \(J\le n^{\delta-\xi}\) just as for the square graph.
It is essential that \(K_0\) is known from the first five actual
roots and the supplied graph; there is no claim that one can
choose it from the as-yet-unknown resultants, or that any short
rational graph list covers the generic unequal-resultant pairs.
