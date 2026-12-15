# Balanced true pair lattices and small-denominator cross-ratios

2026-12-15 UTC. **Proved genuine below-target sectors.** They do
not provide the missing small-denominator source from arbitrary
large additive energy.

Write a true four-root equality in sign order
\(x_1+x_2+x_3+x_4=0\), with \(x_1,x_3>0\) and \(x_2,x_4<0\),
all \(|x_i|\in(T/2,T]\) and genuinely \(y=(\log X)^{3/2}\)-smooth
at a polynomial height \(T\). Set
\[
 S=x_1+x_3=-x_2-x_4,\quad B_0=x_2+x_3,\quad
 C=x_1x_2,\quad C'=x_3x_4,\quad P_*=x_1x_2x_3x_4=CC'>0.
\]
All counts below allow bounded subpower losses at fixed polynomial
height, as in the [primitive progression envelope](polylog-friable-energy-primitive-envelope.md).
The denominator count below does not require any pair-gcd trim.

## 1. First receiver: a genuinely common pair lattice

For a positive genuine integer basis
\[
 L=\begin{pmatrix}a&b\\-c&d\end{pmatrix},
 \qquad a,b,c,d>0,
\]
the **cross** products \(ad,bc\), not \(ac,bd\), are the physical
positive roots, and \(\det L=ad+bc=S\). Both actual products
are in the original dyad. Suppose the two sides of the equality
admit such bases \(L,L'\) spanning the same actual lattice in
\(\mathbb Z^2\). Require that the change of basis have all four
entries nonzero (the common-column/shear cases are not in this
sector). This count does **not** assume \(G=T^{o(1)}\).

In each basis choose a column with smaller raw product, so
\(ac\le T\) if the first column was chosen, or \(bd\le T\) if the
second was chosen, because \((ac)(bd)=(ad)(bc)\le T^2\).
The two chosen actual columns are not parallel: each \(L'\)
column has nonzero components in both \(L\) directions.
Their nonzero integer determinant is divisible by the unknown
index \(S\), so once the two exact columns are fixed there
are \(T^{o(1)}\) possible \(S\)'s.

If the chosen column was \((a,-c)\), fixing \(S\) gives
\(a d+b c=S\). With \(g=(a,c)\), \(d\) is confined to one
progression of step \(c/g\) and length \(O(Tg/(ac)+1)\) in
consecutive progression indices. One \(d\) fixes \(b\).
For fixed dyads \(a\asymp A_1,c\asymp C_1,g\asymp G_1\),
the number of true seeds is at most
\(T^{o(1)}(A_1 C_1/G_1)^{1/3}\): choose \(g\), \(a/g\) and
\(c/g\) as three true smooth numbers. Multiply by the smooth AP
bound \((T G_1/(A_1 C_1))^{1/3}T^{o(1)}\).
The product is \(T^{1/3+o(1)}\). For the second column the
argument is identical with the respective raw pair of factors.
Use both sides, charge the \(T^{o(1)}\) index menu from the
two columns and sum over dyads. Thus the entire nontrivial
actual common-lattice sector costs \(T^{2/3+o(1)}\), uniformly
in the size of the change of basis and without a bound on its
number of Euclidean turns.

## 2. A one-scalar description in a true rank-two chart

Suppose a true equality came from \(x_i=u_i v_i\), with \(u\)
on a two-plane and \(v\) on its orthogonal plane, where the
four restricted coordinate directions on the first plane are
all distinct. Write those planes in a pivot chart as
\[
 u=(s,t,\alpha s+\beta t,\gamma s+\delta t),\qquad
 v=(-\alpha r-\gamma w,-\beta r-\delta w,r,w),
\]
where all four coefficients and
\(K=\alpha\delta-\beta\gamma\) are nonzero.
The four products \(sr,sw,tr,tw\) have rank one.
Eliminating all but \(Y=sr\) gives
\[
 -\alpha K Y^2+
 (Kx_3-\beta\gamma x_2-\alpha\delta x_1)Y
 +\delta x_1x_3=0 .
\]
For \(\tau=\alpha\delta/(\beta\gamma)\ne0,1\), the square
discriminant after division by \((\beta\gamma)^2\) is
\[
 z^2=[(\tau-1)x_3+\tau x_1-x_2]^2+4\tau x_1x_2
     =(S\tau-B_0)^2+4C\tau.                                    \tag{1}
\]
The same \(\tau\) is invariant under **all** coordinatewise
true factor transfers \(u_i\mapsto t_i u_i,\ v_i\mapsto v_i/t_i\).
At fixed signed \(x_1,x_2\) and \(\tau\), the difference
of squares in (1) has fixed nonzero right hand side
\(4\tau x_1x_2\). Clearing a polynomial-height rational
denominator, there are \(T^{o(1)}\) integer factor pairs and
thus \(T^{o(1)}\) options for \(x_3,x_4\). This is an actual
integer receiver per scalar, not a statement that a small
menu is available for each original early pair.

## 3. All rational numerators at a bounded denominator

There is a complementary receiver needing only the
**denominator** \(b\) of a nontrivial \(\tau\) in (1). For
\(1\le B\le T^{O(1)}\), the number of true equalities
admitting any rational \(\tau\ne0,1\) with reduced denominator
\(b\le B\) and \(z\in\mathbb Q\) in (1) is
\[
                              \ll B\,T^{2/3+o(1)} .             \tag{2}
\]
There is no bound on the numerator in this statement.
In particular the entire integral-\(\tau\) sector is
paid. For a polynomial \(B<T^{1/12-\epsilon}\), (2) is still
below the target.

Let \(\tau=a/b\) in lowest terms. Equation (1) implies
\(bz\in\mathbb Z\) and \(bz\equiv Sa-B_0b\pmod 2\).
Define the nonzero rational divisor read
\[
 q_*=\tfrac12(Sz+S^2\tau+2C-SB_0).
\]
An exact difference of squares gives
\[
 q_*+P_*/q_*=S^2\tau+C+C',\quad
 bq_*\in\mathbb Z,\quad bP_*/q_*\in\mathbb Z,\quad
 b(q_*-C)\in S\mathbb Z.                                       \tag{3}
\]
The first identity uses \(SB_0-C=-x_3x_4\).
If \(q_*<0\), switch \(x_1,x_3\) and replace \(q_*\) by
\(-q_*\); the new \(\tau\) is \(1-\tau\), with the same denominator.
Indeed the new \(C+C'\) is \(-S^2-(C+C')\), and the congruence
in (3) is preserved. We can therefore assume \(q_*>0\).

Clamp the prime exponents of \(q_*\) to
\([0,v_\ell(P_*)]\), giving \(q_0\mid P_*\) and
\(f=q_*/q_0=f_+/f_->0\) with coprime integers \(f_+,f_-\)
and \(f_+f_-\mid b\). This follows directly from both integrality
constraints in (3). Allocate \(q_0\) as
\(\prod_i\ell_i^0\), where \(\ell_i^0>0\) divides \(|x_i|\),
and put \(m_i^0=x_i/\ell_i^0\). These are still genuine
smooth factors. Change only slot 1 to
\(\ell_1=f\ell_1^0,\ m_1=m_1^0/f\), keep the other slots,
and now \(\prod_i\ell_i=q_*\), \(\prod_i m_i=P_*/q_*\).

The two rational bases are
\[
 L=\begin{pmatrix}\ell_1&\ell_3\\-m_3&m_1\end{pmatrix},\qquad
 L'=\begin{pmatrix}-m_2&-m_4\\-\ell_4&\ell_2\end{pmatrix}.
\]
Their determinants are both \(S\), and their signed bottoms
and positive tops are in the format of §1. Direct inversion
gives \(L'=L\begin{pmatrix}p&-r\\-s&q\end{pmatrix}\), with
\[
 \begin{aligned}
 Sp&=\ell_3\ell_4-m_1m_2,&
 Sq&=\ell_1\ell_2-m_3m_4,\\
 Sr&=\ell_2\ell_3+m_1m_4,&
 Ss&=\ell_1\ell_4+m_2m_3.
 \end{aligned}
\]
In particular \(pq=\tau,\ rs=\tau-1\) by (3) and the equality
of the two physical sums. All four entries are nonzero.

### Choose the real factor allocation before reading the two columns

First divide the actual common gcd to assume the four roots
are primitive; both (1) and \(\tau\) survive, with \(z\)
rescaled by the same gcd. We first give the direct integer
index bound, then its square-denominator sharpening.
At a prime \(\ell\mid S\), set
\(e=v_\ell(S)\), \(d=v_\ell(b)\), \(t=v_\ell(q_*)\), and
\(t_0=v_\ell(q_0)\). At most one opposite lane \((1,3)\) or
\((2,4)\) has \(\ell\)-factors, because the roots in each
lane are negatives modulo \(S\), and the total word is
primitive. If \(d\ge e\) no allocation is needed at this
prime.

In the remaining case \(d<e\), call an affected lane root
\(i\) and let \(a_i=v_\ell(x_i)\). For the lane \((1,3)\),
group the anchors \(C,-x_1x_4\) with root \(1\), and
\(C',-x_2x_3\) with root \(3\). For lane \((2,4)\) reorder
the crossed anchors accordingly. Each anchor has valuation
\(a_i\); their difference within root \(i\) has valuation
\(e+a_i\). Let \(U_i,V_i\) be the two readings of the
valuation of \(q_*\) minus that anchor. They are at least
\(e-d\) by (3), so \(t\ge0\) and \(t_0\le t\).
The capacity for \(j_i=v_\ell(\ell_i^0)\) is
\[
             c_i=\min(a_i,\ U_i-e+d,\ V_i-e+d)\ge0 .
\]
This capacity suffices simultaneously for both anchor
tests.

Indeed the two product identities
\[
 (q_*-C)(q_*-C')=q_* S^2\tau,\qquad
 (q_*+x_1x_4)(q_*+x_2x_3)=q_* S^2(\tau-1)
\]
follow from (3). If \(d=0\), one of \(\tau,\tau-1\) is a
unit at \(\ell\), so choose the corresponding values
\(W_i=U_i\) or \(W_i=V_i\) with sum \(t+2e\). If \(d>0\), both
valuations are \(-d\) and either corresponding sum is
\(t+2e-d\).
Thus the sum of \(W_i-e+d\) in the two slots is at least
\(t_0\). If no capacity is smaller than that quantity in
its slot we are done. If a capacity is smaller, either
\(W_i>e+a_i-d\) because of the \(a_i\) cut, or the other
anchor valuation is smaller than \(W_i\). In that second
case it equals \(e+a_i\) by the ultrametric inequality,
again giving \(W_i>e+a_i-d\) and \(c_i=a_i\).
In either case \(d<e\) implies \(W_i>a_i\), hence \(t=a_i\)
and that one capacity already equals \(t_0\).
So choose the two \(j_i\)'s to sum exactly to \(t_0\), within
their capacities. Carry this out separately at every
prime. The allocation uses actual factors of the genuine
\(x_i\)'s whose product is precisely \(q_0\).

### Determinant of two known true columns

Let \(L_0,L'_0\) be the raw genuine bases before changing
slot 1. Choose the smaller **raw** column product in
each, exactly as in §1, and call the two exact raw columns
\(u,v\). The nonzero integer determinant
\[
           J=\det(\operatorname{diag}(f_+,f_-)u,\ v)
\]
is known from these two columns and \(f\). It is nonzero
because \(L=\operatorname{diag}(f,1)L_0
\operatorname{diag}(1,f^{-1})\), and neither column of
\(L'_0=L'\) is parallel to either column of \(L\) when
\(\tau\ne0,1\).

Each of the four possible column determinants has the
exact form
\[
       J=\frac{\pm f_- (q_*-C_*)}{\ell_i^0\ell_j^0},
\]
with one genuine \(\ell_i^0\) in each opposite lane and
\(C_*\) the corresponding anchor for both roots. This
is checked by the two-column determinant itself, not by a
generic rational coefficient bound. For example the two
first columns give
\(-f_-(q_*+x_2x_3)/(\ell_2^0\ell_3^0)\).
For every \(\ell\mid S\) with \(d<e\), the allocation
ensures \(v_\ell(J)\ge e-d\). The same lower bound when
\(d\ge e\) holds just because \(J\) is an integer.
Therefore
\[
                               S\mid bJ.                         \tag{4}
\]
There is no gcd or second denominator price.

For fixed \(b\) there are only \(T^{o(1)}\) options for \(f\),
and then the polynomial-height nonzero integer \(bJ\)
supplies only \(T^{o(1)}\) possible \(S\)'s, after the four
actual seed values have been fixed. Use the two **raw**
determinant equations and AP estimates of §1, including
their cancellation of the ambient column gcd. They cost
\(T^{2/3+o(1)}\) in total for one \(b\), then sum over
\(b\le B\). Counting the scaled integers as if they were
smooth would give a wrong power of \(b\).
Finally, restoring a genuine common gcd \(g\) replaces
the height by \(T/g\), and
\(\sum_{g\ {\rm smooth}}g^{-2/3}=T^{o(1)}\) by Rankin's
Euler product. All divisor and height overheads are
uniform relative to the original ambient \(T\), even
when a cofactor height is short. This proves (2) without
any gcd trim.

## 4. Square-denominator refinement, without gcd trimming

Let \(F=f_+f_-\) and \(G=\gcd(S,P_*)\). If
\(v_\ell(f)\ne0\), the only negative valuation between
\(q_*\) and \(P_*/q_*\) is \(-|v_\ell(f)|\);
hence \(v_\ell(b)=2v_\ell(S)+|v_\ell(f)|\). If
\(v_\ell(f)=0\), \(\ell\mid S\) and \(\ell\nmid P_*\),
the two anchors \(C,C'\) agree mod \(\ell^{v_\ell(S)}\)
and \(q_*\) is a unit. The product identity in §3 gives
\[
     v_\ell(b)=2\max(0,v_\ell(S)-v_\ell(q_*-C)).
\]
Outside \(S\) and \(F\) the denominator has no prime factors.
Consequently
\[
        b=F d_0 m^2,\qquad
        d_0\ \text{squarefree},\quad
        d_0\mid\operatorname{rad}G,\quad (d_0,F)=1.              \tag{5}
\]
In particular \(d_0\) is genuinely \(y\)-smooth, even
without any upper bound on \(G\).

In fact the true allocation can achieve the stronger
index condition \(S\mid d_0 m J\). For
\(\ell\mid F\), \(v_\ell(m)=v_\ell(S)\), which already
suffices. For \(\ell\nmid F\) and \(\ell\mid S\), put
\(s=\lceil v_\ell(b)/2\rceil\). If \(s\ge e=v_\ell(S)\)
there is nothing to show. Otherwise each anchor distance
\(U<e\) equals the paired distance for that product
identity, since those anchors are congruent modulo
\(\ell^e\). If \(d=v_\ell(b)>0\), the identity yields
\(2U=t+2e-d\ge2e-d\), because \(q_*\) is now integral
at \(\ell\); if \(d=0\), \(U<e\) is impossible. Thus all
the relevant anchor valuations are at least \(e-s\).
Repeat the capacity argument in §3 with \(s\) in place
of the old shift \(d\): the sum before cuts is
\(t+2s-d\ge t=t_0\); a loss forces
\(W_i>e+a_i-s>a_i\) and hence one capacity already equals
\(t\). This realizes \(v_\ell(J)\ge e-s\) on the same
true factors. By (5), \(v_\ell(d_0m)=s\) at these primes.
This proves the stronger index test including all overlap
sectors of primitive words.

Even using (4) directly, for each fixed \(f\) the number
of \(b\le B\) in (5) is at most
\[
 \sum_{\substack{d_0\ {\rm smooth}\\d_0\le B/F}}
              (B/(F d_0))^{1/2}
          \le T^{o(1)}\sqrt{B/F}.
\]
Here \(\sum_{d_0\ {\rm smooth}}d_0^{-1/2}=T^{o(1)}\) by the
genuine Euler product. If \(q_*\) is itself an
**actual smooth rational**, i.e. its reduced numerator
and denominator are both genuinely \(y\)-smooth, then
\(F\) is smooth too. Sum the per-\((b,f)\) cost and use
\(\sum_{F\ {\rm smooth}}F^{-1/2}=T^{o(1)}\); the number
of splittings of a given \(F\le B\) into \(f_+,f_-\)
is subpower. This gives
\[
                    \ll T^{2/3+o(1)}\sqrt B
\]
with no small-gcd assumption, including every genuine
integer divisor of \(P_*\).
If the rough part of \(F\) is at most \(R\), the same
argument gives \(T^{2/3+o(1)}\sqrt{BR}\) by summing
its reciprocal square roots. If \(b\) itself is
genuinely \(y\)-smooth, directly counting its
\(B^{1/3+o(1)}\) options wins over the square root:
the cost is \(T^{2/3+o(1)}B^{1/3}\). With actual smooth
\(f\) and rough part of \(b\) at most \(R\), that rough
part in (5) is a square. Counting the smooth part of
\(b\) for each rough square gives the intermediate
\(T^{2/3+o(1)}B^{1/3}R^{1/6}\).
The respective smooth-rational and smooth-denominator
gates therefore reach \(B<T^{1/6-\epsilon}\) and
\(B<T^{1/4-\epsilon}\). None is a supply theorem.

## 5. Scope and the missing source

When \(b=1\), the allocation makes all four change-matrix
entries integral on the primitive word: each corresponding
cross determinant is divisible by \(S\). The two bases
really have a common lattice before common-gcd restoration.
For smaller rational denominator there is a controlled
common index test on two true columns; a congruence on
arbitrarily rounded residues does not suffice.

There is no automatic supply. For an arbitrary true integer
four-word, choosing \(q_0\mid P_*\) does give a rational
square reading through (3), but the denominator of the
resulting \(\tau\) can be of the order \(S^2\). Taking one of
the trivial whole-root pair products yields \(\tau=0,1\),
which is deliberately excluded. For the previous short
marks, a product \(q_0\asymp D^4\) at \(D=T^\gamma\)
and \(S\asymp T\) would give a numerator scale
\(|\tau|\asymp T^{2-4\gamma}\) for \(\gamma<1/2\) and
does not force a small denominator. The newer count
does pay that large magnitude if a small denominator is
independently certified.

A genuine full proof by this route needs the untreated
energy to supply a nontrivial reading with small reduced
denominator, or a stronger estimate on the large-denominator
sector itself. Neither the fact that \(S\) is a popular sum,
nor the ability to refactor each genuine root subpower-many
ways, forces the same lattice or a short rational retune.

### No universal whole-root monomial shortcut

In the genuine private-root sector with subpower square parts
and pair-gcds, each \(|x_i|\) has a private factor of size
\(T^{1-o(1)}\), and none of its private primes divides \(S\).
If one chooses a *fixed whole-root monomial*
\(q_*=\pm\prod_i|x_i|^{e_i}\) of homogeneous degree two with
integral exponents, and some \(e_i\notin\{0,1\}\), the unique
negative valuation between \(q_*\) and \(P_*/q_*\) at each
private prime of that root survives in \(\tau\) in (3).
The denominator already contains its \(T^{1-o(1)}\) private
factor. This observation does not forbid prime-by-prime
true partial factors.

For the exponents in \(\{0,1\}\), take the physical names
\(x=(a,-b_1,c,-d_1)\), \(S=a+c=b_1+d_1\).
The appropriately signed crossed products give the trivial
\(\tau=0,1\). Taking the opposite sign on any of them makes
the integer numerator \(S^2\tau\) congruent to \(-4C\bmod S\),
so the denominator is at least
\((S/\gcd(S,4C))^2=T^{2-o(1)}\) on the low-sharing stock.
For the same-lane whole products \(q_*=\pm ac\) or
\(\pm b_1d_1\), the two signs instead give respectively
\(\tau=1-((a-b_1)/S)^2\) and \(\tau=((a-d_1)/S)^2\).
Thus a small denominator in these cases already requires a
large gcd of \(S\) with an actual cross-gap. No such supply
on the original untreated stock is claimed.

For a concrete original-cutoff non-supply example, take the
primitive signed template \((13,-11,17,-19)\). Here \(S=30\)
and \(C\equiv C'\equiv7\bmod30\), \(P_*\equiv7^2\bmod30\).
For an integral reading, (3) requires \(q_*\) to be a signed
integer divisor of \(P_*\) congruent to 7 mod 30. Among the
six two-prime products only the crossed anchors give such
signed divisors; a one-prime product never has residue
\(\pm7\), so neither does a complementary three-prime
product. The unit and full product are also excluded.
The crossed anchors only give the trivial \(0,1\).
Multiply by 66: the four physical absolute roots
\(858,726,1122,1254\) are even, in \((627,1254]\), and all
their prime factors are at most \(19<(\log1254)^{3/2}\).
They retain the same read set after common-gcd removal.
This exact proper fixture rules out universal integral
supply, not suppression of the large-energy sector.

The same seed/AP proof with the cardinality exponent
\(1\) instead of \(1/3\) shows that unrestricted integer
words admitting denominator \(\le B\) number at most
\(T^{2+o(1)}B\), versus order \(T^3\) proper words in the
integer dyad. Thus one cannot use a generic lattice theorem
alone to produce a uniform short denominator for the
original smooth target.

## Finite identity checks

The [exact branch Actions run](https://github.com/Su-long-ai/math/actions/runs/49649974134/job/152919781442) checked 2,046 genuine rational divisor reads, 8,050 nontrivial denominator factors in the four column determinants, and 149 prime-by-prime allocation cases. It also independently exhausts the explicit proper template with no nontrivial integer read. The run checks the actual integer / rational identities and fixtures, not the asymptotic smooth count or a global supply.
