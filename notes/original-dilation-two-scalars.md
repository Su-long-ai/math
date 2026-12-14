# Two scalar actions on a local additive graph

This completes the [dilation-graph claim](original-dilation-graphs.md).
We write \(\sigma(\lambda)=S_\lambda\) for the low action.
The coefficient of a vertical scalar is denoted by itself.
All actions commute. The proof must account for two issues:
linear independence for one scalar action does not imply independence
for their joint algebra, and a field of sequences of prime-field
elements is not itself a prime field.

## 1. Bounded generation of the low scalars

Here is the algebraic device used below. Let a nonzero module carry
commuting unital actions of the low field \(K=\prod_\omega\mathbb F_p\),
a high field \(H\), and an operator \(c\). Assume a bank of equalities
\[
      \sigma(a)+\sigma(b)c=A+B c,\qquad
      a,b\in K,\quad A,B\in H,                                    \tag{6}
\]
as operators on that module. The low pairs range over all sequences
from finite banks on which **every nonzero linear functional**
on the pair takes at least \(p^\eta\) values. The high coefficients may depend on the sequence.
Include \(0,1,c\) among the common expressions. Assume either

1. every nonzero low polynomial in \(c\) acts injectively, or
2. the low algebra \(K[c]\) in these actions is a field of fixed
   finite degree \(d\) over \(K\).

Then there is a fixed \(D\) such that for every \(\lambda\in K\),
\[
              \sigma(\lambda) Q_\lambda(c)=P_\lambda(c),\qquad
              P_\lambda,Q_\lambda\in H[t],\quad
              \deg P_\lambda,\deg Q_\lambda\le D,                   \tag{7}
\]
and \(Q_\lambda(c)\) acts injectively.

### Transcendental case: a polynomial box, not pointwise division

First work before evaluation, with the finite bank of linear
polynomials \(a+bt\) over \(\mathbb F_p\), including \(0,1,t\).
Use a single representative per distinct nonzero leading coefficient.
At bounded cost we can form a family of polynomials of one bounded
degree \(D_0\) with at least \(p^{3/5}\) different leading
coefficients by addition, subtraction and multiplication alone.

Indeed if the current leading set is \(U\), let
\(R_*=(U-U)/(U-U)\) with zero denominators omitted. If it is not
the whole prime field, there exists \(v\in1+R_*\) outside \(R_*\)
since translation by 1 generates the field additively. Then
\(|U+vU|=|U|^2\). If it is the whole field, choose \(v\ne0\)
with \(|U+vU|\gg\min(|U|^2,p)\): summing the collision count
over all \(v\) gives at most \(p|U|^2+|U|^4\), and use Cauchy.
In either case express \(v=n/d\) with \(d\ne0\) a difference
of leading values and \(n\) a difference or a sum of two
differences. Form polynomials with these leading coefficients
using the current family, of the same current degree. For each
pair of current polynomials \(P,P'\) form
\(D_* P+N_* P'\) with these fixed denominator and numerator
polynomials. Their leading coefficients are \(dU+nU\);
discard a possible zero and keep one per value. Repeating
a bounded number of times depending on \(\eta\) proves the claim.

For fixed \(m>5D_0\), the polynomials
\[
                        \sum_{j=0}^{m-1} t^j P_j(t)
\]
take at least \(p^{3m/5}\) distinct values: read the leading
coefficient from the last term, subtract its **chosen** polynomial,
and continue. Their ambient space has size \(p^{D_0+m}\),
strictly less than the square of this bank size. For **any**
\(\lambda\in\mathbb F_p\) there is a collision of \(U_1+\lambda U_2\)
on two different ordered pairs from this polynomial bank.
The difference of their second members is a nonzero polynomial.
This identity, on sequences and evaluated at \(c\), gives (7):
all chosen polynomials have simultaneous high expressions of
bounded degree by (6), and the low denominator is injective.
All operation counts are bounded independently of the primes;
if several finite expression shapes occur, pass to the shape
selected by the ultrafilter. No evaluation at a conveniently
chosen numerical value of \(c\) was used.

### Algebraic case

A defining irreducible polynomial of fixed degree \(d\) over
\(K\) remains irreducible at almost all indices in the ultrafilter
sense: otherwise choose factors of fixed smaller degrees on such
a set. So work in the finite fields \(\mathbb F_{p^d}\) with
\(c\) the corresponding class. The evaluated low bank contains
\(0,1,c\) and has at least a fixed power of \(p\) elements.
Indeed for \(d>1\) the coefficient pair is read back uniquely,
and for \(d=1\) use the linear functional \((a,b)\mapsto a+b c\).

For a current bank \(U\) keep \(0,1,c\). If
\((U-U)/(U-U)\) is not the whole extension, it cannot be
a subfield since it contains \(c\). Thus a bounded field
operation on two ratios produces a \(v\) outside the ratio set
(the set is already closed under nonzero inversion and negation).
Then \(U+vU\) contains \(U\) and has size \(|U|^2\).
After boundedly many steps the ratio set is the entire extension.
In particular every base scalar can be formed at bounded depth.
Clearing the divisions gives (7), since all the low denominators
are units. 

### Consequence for the high action

Suppose in addition either every nonzero high polynomial in \(c\)
acts injectively or \(H[c]\) is a field of finite degree over \(H\).
In the field case, (7) puts \(\sigma(K)\) in that field of operators.
In the injective case compare (7) for \(\lambda\) and
\(\lambda^{D+1}\). Cross multiplication gives a polynomial
identity in \(H[t]\) since a nonzero polynomial acts injectively on
a nonzero module. Hence
\[
               (P_\lambda/Q_\lambda)^{D+1}
                    =P_{\lambda^{D+1}}/Q_{\lambda^{D+1}} .
\]
A nonconstant rational function raised to this power would have
degree greater than \(D\), using reduced numerator and denominator.
Thus \(P_\lambda/Q_\lambda\) is constant and injectivity gives
that \(\sigma(\lambda)\) acts by a high scalar. In both cases
a nonzero finite-dimensional high subspace invariant under the
low field exists: take the appropriate high field times any
nonzero vector.

## 2. Rational targets

Use the submodule generated by the \(F_i\) over the commutative
algebra of the two actions. Suppose it is nonzero, and pass to a
nonzero simple quotient. Such a quotient exists by finite generation:
the union of a chain of proper submodules cannot contain all the
generators. A simple module over a commutative unital ring is its
residue field at a maximal ideal, by evaluation at any nonzero
module element. Both scalar fields inject. After relabelling, the
first generator has nonzero image and we may divide by it in this
field.

For \(k=2\) write \(c\) for the ratio of the second image to the first.
Relation (4) of [part I](original-dilation-graphs.md) is exactly (6),
with \(H=\prod_\omega\mathbb Q\). Both polynomial alternatives
of §1 are automatic in a field. Hence this residue field contains
the low field inside an extension of \(H\) of bounded degree.
For \(k=1\) one gets the same conclusion directly: the low
multipliers from the bank belong to \(H\), and generate the whole
low field by the prime-field ratio argument.

This is impossible. Take arbitrarily many distinct fixed rational
primes \(\ell_1,\ldots,\ell_m\). Their square classes in \(H\)
are independent, since no nonempty product is a rational square.
In \(K\) their square classes span dimension at most one over
\(\mathbb F_2\): this holds in every odd prime field away from
these primes, and the finite pattern can be fixed along the
ultrafilter. Thus \(m-1\) independent products have square roots
in the low field. Adjoining these to \(H\) requires degree
\(2^{m-1}\). For example at each quadratic adjunction \(L(\sqrt a)\)
a base element can become a square only if it or its quotient by
\(a\) was already square in \(L\), by expanding
\((u+v\sqrt a)^2\). Induction gives the degree assertion.
Both actions agree on fixed rational numbers, so taking \(m\)
large is the contradiction.

## 3. Modular targets: no finite-dimensional invariant subspace

Suppose some \(F_i\) is nonzero in the quotient of part I. Let
\(e\) be the **largest** exponent with some \(G_i=p^e F_i\ne0\);
it exists since \(p^r=0\) vertically. In the joint module
\(\mathcal M\) generated by these \(G_i\), multiplication by \(p\)
is zero. Hence the high action factors through the residue field
\(H=\prod_\omega\mathbb F_p\). Although it is the same abstract
field as \(K\), its action is not being identified with the low
action. For \(\lambda\in K\) put \(N_\lambda=\sigma(\lambda)-\lambda\)
where the second term is the high action. Relation (4) becomes
\[
                        \sum N_{\bar x_i}G_i=0.                      \tag{8}
\]
There is no need to divide any \(F_i\) by \(p\).

There is **no** nonzero finite-dimensional high subspace of
\(\mathcal M\) invariant under all low scalars. Otherwise choose a
fixed high basis \(g_1,\ldots,g_d\) of it, represented by fixed
expressions of part I. For each finite prime and
\(\lambda\in\mathbb F_p\), choose a matrix over \(\mathbb F_p\)
minimizing the maximum cost of the expressions
\(\sigma(\lambda)g_j-\sum_i m_{ij}g_i\), using any fixed system
of vertical lifts of the entries and the cost from part I.
The maximum over \(\lambda\) of this minimum tends to zero:
otherwise choose a worst sequence; its true matrix in the invariant
subspace gives smaller cost. Thus every sequence of selected
matrices represents the required action. By high independence,
the selected finite matrices are additive in \(\lambda\) and
take 1 to the identity, simultaneously for all inputs at almost
all indices along the ultrafilter. If not, choose a failing pair
or the failing identity and contradict uniqueness in the module.
But on each **finite prime field** these properties give the
ordinary scalar matrices \(\lambda I\). This contradicts the
scalar fact in [part I, §3](original-dilation-graphs.md#3-a-scalar-fact-in-the-modular-case).
This step does not assume additivity on a characteristic-zero
limit field determines an arbitrary field action.

## 4. Escaping nilpotence

At least one \(N_{\bar x_i}\) from (8) is not nilpotent on
\(\mathcal M\). Suppose instead all of them were nilpotent.
The set of \(\lambda\) with nilpotent \(N_\lambda\) is a subfield:
use additivity, commutation,
\(N_{uv}=\sigma(u)N_v+vN_u\), and
\(N_{u^{-1}}=-\sigma(u)^{-1}u^{-1}N_u\).
The bank has a coordinate of size at least \(p^\eta\), so the
bounded ratio argument gives the entire low field. We do not
assume a common bound on the nilpotence orders.

Fix \(0\ne g\in\mathcal M\). For each fixed \(j\ge1\) there
exists a fixed accuracy \(\epsilon_j>0\) for which the fraction
of \(\lambda\) where the cost of \(N_\lambda^j g\) is at most
\(\epsilon_j\) is less than \(2^{-j-2}\) along the ultrafilter.
Here use a fixed expansion of the expression, e.g. the binomial
formula. Otherwise by taking tolerances down to zero sufficiently
slowly we have finite sets \(B\) of fractions at least \(2^{-j-2}\)
on which **every** choice of \(\lambda\) has \(N_\lambda^j g=0\).
The slow choice can be made by imposing successively the first
\(m\) requirements at indices at least \(m\), then using the
largest such \(m\) bounded by the index.

By repeated Cauchy there are \(\gg_j p^{j+1}\) additive cubes
\(a+\sum_{i\in I}h_i\), \(I\subseteq[1,j]\), contained in \(B\):
the normalized count is at least the density to the power \(2^j\),
by inducting on the common last difference. At least
\(\gg_j p^j\) direction tuples occur. Polarization gives on
any sequence of these tuples
\[
                 j!\,N_{h_1}\cdots N_{h_j}g=0,
\]
by the alternating sum of \(N_{a+\sum_{i\in I}h_i}^j g\).
This is impossible. Choose \(h_1\) among the \(\gg_j p\)
values with \(\gg_j p^{j-1}\) completions so that
\(N_{h_1}g\ne0\), possible by the scalar fact in part I.
Repeat with the new nonzero vector and remaining completions;
the same argument ends with a nonzero product. The fixed \(j!\)
is invertible.

Finally the union of the first finitely many small-cost exceptions
just obtained occupies less than half the field. Let this number
of tests increase sufficiently slowly and choose a sequence
\(\lambda\) avoiding all fixed tests. Then \(N_\lambda^j g\ne0\)
for every fixed \(j\), a contradiction. This proves the claim.

## 5. Localization and return to the genuine graphs

For \(k=1\) (8) already contradicts the scalar fact. For \(k=2\)
choose a bank row with \(b_*=N_{\bar x_2}\) not nilpotent, after
exchanging coordinates if necessary. Put \(a_*=N_{\bar x_1}\)
for that row. Localize the joint module by inverting \(b_*\).
It stays nonzero, since its vanishing would kill both original
generators by fixed powers of \(b_*\), hence kill the module by
one power. In this localization
\[
                     G_2=cG_1,\qquad c=-a_*/b_* .
\]
The localized module is generated by \(G_1\) over the localized
algebra, so (8) for every other row gives (6) **as operators**.

If a nonzero high polynomial in \(c\) kills some nonzero vector,
factor it and choose a nonzero vector killed by an irreducible
factor (apply factors until the first annihilation). Restrict to
its cyclic submodule over the entire localized algebra. The high
polynomial action there factors faithfully through the corresponding
finite field extension of \(H\), since all actions commute.
Otherwise all nonzero high polynomials act injectively. Do the
same with low polynomials, within the surviving module. These
restrictions preserve the alternative already obtained. Thus
§1 supplies a nonzero finite-dimensional high subspace \(W_*\)
in the localization, invariant under every low scalar.

It remains important to get back before localization. The operator
\(b_*\) preserves \(W_*\), and is injective there, hence invertible.
Some high polynomial \(f\) with \(f(0)\ne0\) satisfies
\(f(b_*) W_*=0\), by the characteristic polynomial. A high basis
of \(W_*\) consists of fractions with powers of \(b_*\) as
denominators. Multiply this basis by one common sufficiently large
power to get representatives in \(\mathcal M\) which are genuinely
annihilated by \(f(b_*)\): clear the denominators, then use the
definition of zero in the localization, only for this finite list.
Their images still form a basis of \(W_*\). On the kernel of
\(f(b_*)\) the localization is injective, since \(f\) is coprime
to every power of the variable. Every low action preserves the
kernel. Thus every relation giving the low action on this basis
lifts to \(\mathcal M\), without a new denominator for each
multiplier. This contradicts §3 and finishes the proof.

[Application to the three-coordinate prime-power profile](original-three-prime-powers.md)
