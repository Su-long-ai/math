# Radix obstructions to any height-independent PTE witness order

**Proved finite-order obstruction, not a counterexample at every fixed order
for the same height exponent.** For a true integer set \(H\), the target
witness is two equal-length multisets of elements of \(H\) that agree in
the first two power sums and disagree in the third. The constructions
below in fact admit no *distinct* first-two-moment multisets at the
specified orders. They leave the original
[fixed-order one-witness question](../checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md#3-a-separate-consequence-on-arbitrary-low-folds-and-the-gap)
and the unrestricted cubic eighth moment open.

The descriptions in §§2–3 give the following first families. For each fixed \(r\ge2\) there are arbitrarily large \(m\) and
\(H\subset[1,O_r(m^{2r-1})]\) of cardinality \(m\) with no distinct
multisets of common size at most \(2r+1\) agreeing on their first two
moments. For \(r\ge4\), \(2r+1\) can be replaced by \(2r+2\).
Thus at any fixed \(C>2r-1\), a uniform witness order in
\(H\subset[-m^C,m^C]\) must exceed these respective lengths. This is
an obstruction that grows linearly with the height exponent, not a
disproof that a length depending on \(C\) exists.

## 1. Literal no-carry identities

Take an arbitrarily large prime \(p\), a fixed sequence of positive
exponents \(e_0,\ldots,e_{r-1}\) of which at least one is one, and write
\[
 A_i(j)=(i^{e_j}\bmod p)\in[0,p-1],\qquad
 h_i=\sum_{j=0}^{r-1} A_i(j) B^{r-1-j},
 \qquad B=4Lrp^2.
\]
Here \(L\) is the largest word length claimed; the index \(i\) ranges
over a set of representatives in \([1,p-1]\) specified below.
The digit at any position with exponent one is \(i\); the \(h_i\)
are all distinct. If \(\ell\le L\) and two ordered \(\ell\)-tuples of such
indices have equal sums of \(h_i\) and \(h_i^2\), mark their signed
difference by brackets and put \(P_k=[\sum i^k]\pmod p\).
Every signed digit coefficient of the first equality has magnitude at
most \(L(p-1)<B\); every analogous coefficient of the second
has magnitude at most \(Lr(p-1)^2<B\). Reducing the lowest coefficient
modulo \(B\) and iterating shows each signed coefficient vanishes
as an integer. The first and second identities therefore imply
\[
      P_{e_j}=0\quad(0\le j<r),\qquad
      \sum_{\substack{0\le i,j<r\\i+j=s}}P_{e_i+e_j}=0
               \quad(0\le s\le 2r-2).
\]
The \(i,j\) in the second display are **digit positions** and the
sum uses ordered pairs. The statements here do not infer integer
equalities from modular ones: modular Newton identities below
identify each actual chosen index through its unique representative.

## 2. One exceptional large exponent, recovering order \(2r+1\)

Take \(L=2r+1\), \(p>L+1\), \(e_j=j+1\) for \(j<r-1\), and
\(e_{r-1}=r+1\). Use \(1\le i\le m=\lfloor p/(2L)\rfloor\).

For \(s<r-1\), every square product contributes to \(P_{s+2}\),
so these equations recover \(P_2,\ldots,P_r\). Also \(P_{r+1}=0\)
from the last digit in the first-moment identity. For
\(r-1\le s\le2r-4\), the equation is
\(c_s P_{s+2}+2P_{s+3}=0\), where \(c_s\) counts pairs of positions
below \(r-1\) summing to \(s\). Read these in increasing order.
At \(s=2r-3\) only the two exceptional cross products occur,
giving \(P_{2r}=0\), and at \(s=2r-2\) the exceptional square gives
\(P_{2r+2}=0\). Thus \(P_1,\ldots,P_{2r},P_{2r+2}\) all vanish.
For \(r=2\) the middle range is empty; \(1,2,3,4,6\) is precisely the
decoded sequence.

If \(\ell\le 2r\), Newton's identities in \(\mathbb F_p\)
give the two identical root multisets. For \(\ell=L=2r+1\), they
give all \(e_1,\ldots,e_{L-1}\) (now elementary symmetric functions,
not digit exponents). The only possible difference is in \(e_L\).
Newton's identities at orders \(L\) and \(L+1\), using \(L\) odd
and no \(e_{L+1}\), give
\[
     P_L=L\Delta e_L,\qquad
     P_{L+1}=e_1 P_L+p_1\Delta e_L=(L+1)e_1\Delta e_L.
\]
The common \(e_1=p_1\) is a positive sum at most \(Lm\le p/2\);
it is nonzero modulo \(p\). Since \(P_{L+1}=0\), also \(\Delta e_L=0\).
Equality with multiplicities follows by unique polynomial factorization
over the field. The size is \(m\asymp_r p\) and the height is
\(O_r(p B^{r-1})=O_r(m^{2r-1})\).

## 3. An early missing digit, recovering order \(2r+2\)

For \(r\ge4\) take \(L=2r+2\), \(p>L\), \(e_0=1\) and
\(e_j=j+2\) for \(1\le j<r\); use all \(1\le i\le m=p-1\).
The first-order read gives \(P_1,P_3,\ldots,P_{r+1}\).
The leading square gives \(P_2\) and in particular
\(P_1,\ldots,P_5\) now vanish. For every \(2\le s\le 2r-2\)
there is a pair of strictly positive positions \(i,j\) with \(i+j=s\).
Such pairs all give \(P_{s+4}\); if \(s\le r-1\) the two position-zero
cross terms give \(2P_{s+3}\). The exact equation is
\[
        c_s P_{s+4}
        +2\,\mathbf 1_{s\le r-1}P_{s+3}=0,
        \qquad 1\le c_s\le r-1 <p.
\]
Read it in increasing order to obtain \(P_6,\ldots,P_{2r+2}\).
Newton and unique factorization now apply at every allowed length,
without a condition on the first power sum. The same height bound
holds. The implicit height constant is absorbed if the stipulated
height exponent is any fixed \(C>2r-1\).

## 4. Two reversed exponent blocks: orders as large as \(3r-1\)

There is a stronger encoding at the same height, with no Schur
determinant or auxiliary admissibility condition. Let \(r=a+b\) with
\(a\ge1\), \(b\ge a+1\). Index the \(r\) digit positions by
\(0,\ldots,r-1\), in the convention of §1. Assign exponents
\[
  i\in[1,a] \text{ to position }a-i,\qquad
  2a+1+j\ (0\le j<b)\text{ to position }r-1-j .
\]
The leading digit need not now have exponent one: a digit in the
first block does have exponent one and this already makes \(h_i\)
injective. Use all \(1\le i\le p-1\), take \(L=4a+2b\) and \(p>L\).
The first-moment read fixes all powers in
\[
   E=[1,a]\ \cup\ [2a+1,2a+b].
\]
In every square coefficient discard powers already in \(E\).
The remaining exponents are recovered in three disjoint ranges:

1. Exponents \(k\in[a+1,2a]\) can come only from two low-block
   positions, and all their products go to position \(2a-k\).
   These positions are exactly \([0,a-1]\).
2. Exponents \(k\in[2a+b+1,3a+b]\) occur among mixed low-high
   products at position \(3a+r-k\), in \([a,2a-1]\).
   Some of these exponents can also have a high-high contribution
   but only at positions \(\ge2a\); this is irrelevant here.
3. Exponents \(k\in[3a+b+1,4a+2b]\) can only come from two
   high-block positions; all their products go to position
   \(2r+4a-k\), which is \(\ge2a\).
   This whole exponent range is present since \(b\ge a+1\)
   implies \(3a+b+1\ge4a+2\), the least high-high exponent.

Within each displayed range the reading position is injective.
The coefficient of each recovered exponent in its reading is a
positive count of at most \(r<p\) ordered digit pairs. Read the first
two groups, subtract any now known cross contribution from the
higher positions, and read the third. This gives \(P_1,\ldots,P_L=0\).
Newton recovers the true multiset exactly.

For odd \(r=2a+1\) take \(b=a+1\); this gives \(L=3r-1\).
For even \(r\ge4\) take \(a=(r-2)/2\), \(b=a+2\); this gives
\(L=3r-2\). In both cases \(m=p-1\), and the bound
\(O_r(pB^{r-1})=O_r(m^{2r-1})\) is unchanged. In particular this
gives an asymptotic lower obstruction of approximately \(3C/2\)
on the necessary relation order as the allowed \(C\) grows.

[Finite arithmetic regression](../experiments/original_pte_radix_order_barrier.py)
checks the encoded powers and exhaustive multisets on small samples;
it is not the source of the asymptotic assertion.

### 5. The full \(3r-1\) obstruction for even \(r\)

The parity loss in §4 is unnecessary. For every fixed even \(r\ge4\)
there are arbitrarily large sets of height \(O_r(m^{2r-1})\) for which
first and second moments distinguish equal-size multisets through
length \(3r-1\). The \(r=2\) case is already in §1.

Use \(r=2a+2,\ D=3a+2,\ E=[1,a]\cup[2a+1,D]\). Encode \(i\) as the
\(r\) coefficients of
\[
 {\cal P}(i,T)=\sum_{e\in E} i^e A_e(T)
 \quad\text{over }\mathbb F_p,
\]
initially with \(A_e=T^{a-e}\) for low \(e\) and
\(A_e=T^{2a+r-e}\) for high \(e\). Let \(U_k=[t^k]{\cal P}(t,T)^2\),
and write \({\cal A}=A_D,\ {\cal B}=A_{D-1},\ {\cal C}=A_{D-2}\).
First choose the coefficients so that the \(A_e\) are a basis and
\[
  \{U_k:1\le k\le2D,\ k\notin E\}\ \cup\ \{{\cal B}^2\}
  \tag{11}
\]
is a basis in degree at most \(2r-2\).

For \(a\ge2\) perturb \({\cal A}=T^a+\delta T^{r-1}\) and
\({\cal C}=T^{a+2}+\epsilon T^{r-1}\). The low and mixed columns are
triangular modulo degree \(\ge2a\), as in §4; moving either high digit
up cannot change its leading reading. The high columns have indices
\(4a+3,\ldots,2D\) and baseline degrees \(2a,\ldots,4a+1\).
For \(k_0=2D-2\) replace the high column by
\[
 U_{k_0}-3{\cal B}^2-(2\delta/a)U_{5a+1}
                    -(2\epsilon/(a+2))U_{5a+3}.
\]
Here the two subtracted columns have baseline coefficients \(a,a+2\),
respectively. The new column has zero constant and linear terms, and
its \(\delta\epsilon T^{4a+2}\) coefficient is
\(2-4/a-4/(a+2)\ne0\): each mixed correction pairs one perturbed
digit with the lowest high digit. All other columns together
with \({\cal B}^2\) have independent baseline leading degrees
\(0,\ldots,4a+1\). This coefficient proves the full determinant
nonzero as a polynomial. The digit-basis determinant is nonzero at
the origin, so both can be made nonzero at fixed positive integers
\(\delta,\epsilon\). For \(a=1\) keep \({\cal C}=T^3\), take
\({\cal A}=T+\delta T^3,\ {\cal B}=T^2,\ A_1=1\): the six columns
\(U_2,U_6,\ldots,U_{10}\) plus \(T^4\) are independent for any
nonzero \(\delta\), by first eliminating \(1,T^5,T^3\), then
\(T,T^2,T^4,T^6\).

Now replace the encoding polynomial by
\({\cal P}(t,T)+\lambda t^{D+1}{\cal A}\).
Write \(N_j\) for differences of index power sums. The first
moment gives \(N_e=0\) for \(e\in E\setminus\{D\}\) and
\(N_D=-\lambda N_{D+1}\). In the second-moment equation substitute
this relation and quotient by the line \(\langle{\cal A}^2\rangle\);
this removes both high columns \(N_{2D+1}, N_{2D+2}\).
There remain exactly \(2r-2\) columns \(Q_k(\lambda)\),
\(1\le k\le2D,\ k\notin E\). Near \(\lambda=0\),
\[
 \begin{split}
 Q_{2D} &= \lambda U_{2D-1}\pmod{{\cal A}^2},\\
 Q_{2D-1} &= U_{2D-1}+2\lambda{\cal A}{\cal C},\\
 Q_{2D-2} &= {\cal B}^2+2{\cal A}{\cal C}+O(\lambda).
 \end{split}
\]
Thus \(Q_{2D}-\lambda Q_{2D-1}+\lambda^2Q_{2D-2}\) has
leading term \(\lambda^2{\cal B}^2\), while all the other
columns are independent of it at their baseline by (11) and
\(U_{2D}={\cal A}^2\). The quotient determinant is not identically
zero. Fix a positive integer \(\lambda\) avoiding its roots and
take \(p\) avoiding the finitely many determinant divisors. Now the
second moment forces \(N_1=\cdots=N_{2D}=0\) and
\(2\lambda N_{2D+1}+\lambda^2N_{2D+2}=0\).

Put \(L=2D+1=3r-1\). For a multiset of length \(<L\), Newton is
already decisive. At length \(L\), let \(\Delta e_L\) be the
difference of last elementary symmetric coefficients. Newton at
the odd indices \(L\) and subsequent \(L+1\), respectively, gives
\(N_L=L\Delta e_L\) and
\(N_{L+1}=(L+1)e_1\Delta e_L\).
Use true indices \(1\le i\le m=\lfloor p/K_r\rfloor\), for a fixed
\(K_r\ge4\lambda^2L(L+1)\). Then
\(0<2\lambda L+\lambda^2(L+1)e_1<p\) for all sufficiently large
\(p\). It follows that \(\Delta e_L=0\) and the multisets agree.
The digits determine \(i\) because \(A_1\) still gives a recoverable
first-index coordinate. To get the actual integer set, use least
residue digits in base \(B=4Lrp^2\): first and second moments have
no carries, so their exact integer equalities imply all the
conditions used. The height remains \(O_r(pB^{r-1})\).

This attains the \(r+(2r-1)\) linear readings available from the
two moment vectors. It is a growing-\(C\) obstruction, not a
counterexample at one fixed \(C\) to all proposed finite lengths.

### 6. A matching random-set threshold, not a worst-case upper bound

Fix \(C>1\), \(\ell\ge4\), and take a uniformly random \(m\)-subset
of \([N]\), \(N=\lfloor m^C\rfloor\). If \(2\ell>3C\), it contains with
probability \(1-o(1)\) two \(\ell\)-element shores with **all \(2\ell\)
roots distinct**, equal first and second moments, and unequal cubics.
If \(2\ell<3C\), with probability \(1-o(1)\) there is no such cubic
defect at any order \(\le\ell\), even allowing repeated roots. The
equality case is not claimed. This contrasts the deterministic
construction with generic inputs at the same asymptotic line.

**Full interval.** Cauchy--Schwarz gives \(\gg_\ell N^{2\ell-3}\)
ordered pairs with equal lower moments, whereas the
[main Vinogradov bound](https://arxiv.org/abs/1708.01220) gives
\(O_{\ell,\epsilon}(N^{\ell+\epsilon}+N^{2\ell-6+\epsilon})\)
with equal cubic as well. For a specified within-shore repeat,
merge the repeated variable with coefficient \(\pm2\).
For any \(r\ge6\) nonzero integer coefficients \(c_i\) and any
pinned right-hand sides, quadratic orthogonality, Hölder, and
\(\int |F_2|^6\ll_\epsilon N^{3+\epsilon}\), \(|F_2|\le N\)
give \(O_{r,\epsilon}(N^{r-3+\epsilon})\), where
\(F_2(\alpha,\beta)=\sum_{x=1}^N e(\alpha x+\beta x^2)\).
Multiplication by each nonzero \(c_i\) preserves torus Haar measure.
For a specified cross-shore repeat the merged coefficient is
zero; sum its value freely and apply the same bound to \(2\ell-2\)
variables. Both kinds of repeats cost \(O(N^{2\ell-4+\epsilon})\).
There are therefore \(\gg_\ell N^{2\ell-3}\) different \(2\ell\)-sets
supporting a genuine witness (there are only boundedly many orders
and splits of each support).

**Pinned signs.** Once roots are required to be distinct, any
inhomogeneous first-two-moment system in \(r\ge3\) remaining
\(\pm1\) variables has at most \(O_{\ell,\epsilon}(N^{r-3+\epsilon})\)
solutions. Freeze all but three. For equal signs write
\[
 U=3u-S,\quad V=3v-S,\quad
 U^2+UV+V^2=(9T-3S^2)/2,
\]
where \(S=u+v+w,\ T=u^2+v^2+w^2\). A nonzero right-hand side has
divisor-many representations in the Eisenstein integers; zero
allows only the all-equal case. For mixed signs (reverse all and
rename as needed), \(u+v-w=S,\ u^2+v^2-w^2=T\) give
\(-2(u-S)(v-S)=T-S^2\). A zero right-hand side would give \(w=v\)
or \(w=u\), excluded; otherwise use the divisor bound. When
\(r=2,1,0\) there are \(O(1)\) solutions: opposite equal-magnitude
coefficients at zero first-moment difference would force a repeat,
and in all other two-variable cases elimination leaves a nonconstant
linear or quadratic polynomial.

**Second moment.** Use a Bernoulli subset of rate \(q=m/(2N)\);
let \(Z\) be the number of successful supports. Pairs of supports
overlapping in \(t\ge1\) variables (sign choices bounded) have
at most \(O_{\ell,\epsilon}(N^{2\ell-3+\epsilon}F_{2\ell-t})\) possibilities,
where \(F_r=N^{r-3+\epsilon}\) for \(r\ge3\) and \(F_r=1\) otherwise.
They contribute with probability at most \(q^{4\ell-t}\); disjoint
events are independent. Since \(\mathbb{E}Z\gg N^{2\ell-3}q^{2\ell}\),
the normalized variance contributions are bounded by constants
times \(N^{2\epsilon}m^{-t}\) for \(r\ge3\) and by
\(N^{3-r+\epsilon}m^{-(2\ell-r)}\) for \(r=2,1,0\). Each tends to zero:
\(2\ell>3C\), \(C>1\), \(\ell\ge4\), and choose \(\epsilon>0\) sufficiently small depending on the
strict margins.
Thus \(Z>0\) with high probability. The Bernoulli set has size at
most \(m\) with high probability; extend it uniformly at random
to size \(m\). The resulting \(m\)-set is uniform by permutation
invariance (on the negligible overshoot event one can draw a
fresh uniform \(m\)-set), and the witnessed property is monotone.

**Subcritical first moment.** Cancel common roots across shores
and merge repetitions. There are finitely many signed multiplicity
patterns at order \(\le\ell\), with distinct support size \(r\).
There is no nonzero lower relation on \(r\le3\) by Vandermonde.
For \(r\ge6\) the weighted \(L^6\) bound above gives
\(O(N^{r-3+\epsilon})\) possible supports, hence expectation
\(O(m^r N^{-3+\epsilon})=o(1)\) in a uniform \(m\)-set when
\(2\ell<3C\). For \(r=4,5\), freeze all but two and solve the
same nondegenerate weighted equations with a distinctness test.
The resulting expectation \(O(m^r/N^2)=o(1)\) follows from
\(C>2\ell/3\ge8/3\).
