# A genuine packed symplectic carrier for the same equality stock

2026-12-15 UTC. **Exact auxiliary high-moment bounds, not
an independent signed upper for the frozen smooth energy.**

Let the four fixed, genuine root stocks be
\(\mathcal A,\mathcal B,\mathcal C,\mathcal D\subseteq[1,T]\),
each of size at most n. The union of outer root supports
\(\mathcal A\cup\mathcal D\) is disjoint from the union
\(\mathcal B\cup\mathcal C\). We may fix such a partition
preserving a constant fraction of any proper high-energy
stock: randomly assign each *actual value* one of four
colors and retain the fixed designated roles. Words with
any repeated value cost \(O(n^2)\) before this reduction;
a same-side repetition also determines the fourth value
after fixing two. Work with \(g=a-d,\ h=b-c\) nonzero
and \(H=g+h\). Omitted \(g=0\) or \(h=0\) words cannot
contain a proper \(H=0\) source.

## 1. One real angle; flow at every actual root

For an integer polynomial \(\Phi\) use its divided
differences
\[
 \xi=\frac{\Phi(a)-\Phi(d)}{a-d},\qquad
 \eta=\frac{\Phi(b)-\Phi(c)}{b-c},\qquad
 \Omega=H(\xi-\eta).
\]
This retains the exact positive true equality coefficient
\(\mathcal E=\#\{H=0\}\). It is not the spurious operation
of independently flipping one outer phase. Indeed,
\[
 \Omega=g\xi-h\eta+h\xi-g\eta.
\]
The first two terms are separated endpoint chirps; the
last two form the genuine oriented symplectic cross term.
For \(\Phi(X)=X^2\), the frequency simplifies to
\((a-c)^2-(b-d)^2\); the alternate square-zero orientation
is **not** a true source and cannot be counted as such.

For every fixed even k, take \(J=4k\) and
\(\Phi(X)=\sum_{j=1}^{J} U^j X^j\). Choose the integer
base U larger than twice every possible absolute
coefficient in an expanded signed kth moment (e.g.
\(U>32k(2T)^{4k+2}\)). After subtracting the exact
\(H=0\) coefficient, exact ordinary-circle orthogonality
unpacks a signed moment relation to
\[
 \sum_i \varepsilon_i H_i
 \left[\frac{a_i^j-d_i^j}{g_i}
             -\frac{b_i^j-c_i^j}{h_i}\right]=0
       \quad (1\le j\le J).
\]
The bracketed terms are integers. Reduction modulo U
and iteration proves the signed no-carry claim. Group
these equations by the literal endpoint values. Since
the at most \(4k\) distinct values are positive, the
Vandermonde matrix using powers 1 through their count
is invertible (factor the value from each column).
The exact signed flow coefficient at every endpoint is
therefore zero. Each off-equality edge has nonzero
coefficient \(H_i/g_i\) or \(-H_i/h_i\); disjoint
outer and inner supports ensure that a degree-one
vertex in either graph is impossible. Thus each of
the two graphs of k edges on actual root values has
at most k vertices. Enumerate them independently,
with \(O_k(1)\) index partitions. This proves
\[
 \int_0^1\left|\sum_{H\ne0}e(t\Omega)\right|^kdt
                 \ll_k n^{2k}.                         \tag{1}
\]
The underlying actual root stock is unchanged. If
\(n\le T^{1/3+o(1)}\) and \(\mathcal E\asymp T^{3/4}\),
the off-equality norm is a full \(T^{1/12-o(1)}\)
below the reference, at every fixed order chosen in
advance. This is a **single** real angle regardless
of the number of packed digits. It does not imply
that a prescribed low rational or a neighborhood
whose density exponent grows faster than k is typical.
In particular forcing all high digits to be small
near a single archimedean point is not paid automatically.

## 2. Two finite ordinary axes remove the ghost exactly

A distinct finite model obtains the same bound without
large powers or a prescribed short real interval:
choose distinct ordinary primes \(p_1,p_2>y\) with
\(p_1p_2>2T\), and keep rows with both true g and h
units at both primes. For each p independently give
each distinct **actual integer root** an independent
uniform label \(\varphi_p(z)\in\mathbb F_p\); integers
sharing a residue are still different labels unless
they are the same actual root. Replace \(\Phi\)'s
divided differences by label differences divided by g
or h in the corresponding field, and multiply the two
resulting additive characters. Every retained \(H=0\)
word reads 1. For a typical pair of ordinary primes
in a polynomial-size bank this retains \(1-o(1)\)
of the true \(H=0\) stock, by divisor averaging on
each nonzero g and h (or one may simply keep the
verified retained mass).

In a kth moment, if any true endpoint has degree one,
it belongs to only one off-equality word. That word
has nonzero actual \(|H|\le2T\), so some chosen prime
does not divide H. The coefficient of that degree-one
label in the corresponding finite additive character
is nonzero, since the g,h guards are units. Completing
that label kills the whole term. The same two-graph
count gives (1) with product uniform label averaging.
The second prime is essential to this **no-ghost**
argument at smaller scale; one prime alone does not
justify deleting words with nonzero \(H\equiv0\bmod p\).

This finite construction does **not** turn the typical
label assignment into a special low-degree phase; it
only gives legitimate noise around the protected
coefficient on the actual independent label ensemble.

## 3. A coherent-mode and sign check

The complete finite symplectic operator norm is not an
independent bound after dropping the true pair structure.
For example in the one-prime model, for each literal g
let \(X_g(u)\) count true outer pairs with that g and
label divided difference u and multiply by \(e_p(gu)\).
For distinct outer pairs with the same nonzero g the
endpoint labels are independent (within each fixed-g
orientation the pairs are a matching; disjoint role
supports avoid reversed overlaps, or the two different
linear forms can be checked directly). Consequently
\[
 \mathbb E\sum_{g,u}|X_g(u)|^2
 = D+(E_{\rm outer}-D)/p,\qquad
 D=|\mathcal A||\mathcal D|
\]
for stocks with no excluded pairs (or use the actual
retained pair count). The analogous identity holds on
the inner side. Folding literal g to residues can add
aliases, not remove this coherent component. The
uniform-in-u part for each literal g, after the known
chirp factor, is carried by the symplectic transform
precisely to the \(h=-g\) matching. Centering this
part also centers away the desired source. Multiplying
two ordinary axes does not change that fact.

For the low quadratic carrier at an ordinary rational
angle and the genuine sign tag
\(\chi((L+h)(L-g))\), the full ring trace is
\(\operatorname{Tr}(U V U^*V^T)\), where
\(U_{xy}=e_p(\lambda(x-y)^2)\) and
\(V_{xy}=\chi(L+y-x)\) is real. It is **not**
\(\operatorname{Tr}(U V U^*V)\). The latter can be
small by cancellation of \(V\)'s squared Fourier
phases, but realizes the other tag sign and loses the
positive source. With the true sign, the complete
trace is \(\sum_k|\widehat U(k)|^2|\widehat V(k)|^2\)
and retains the principal same-gap mode.

Next falsifiable step: bound the actual signed
symplectic graph on a region whose density is paid by
(1), without replacing the coherent same-gap component
by an independent one or claiming a norm bound on a
thin prescribed phase. The open theorem has not changed.

## 4. Three edge pairings, with all high phases confined to edges

There is another exact one-angle high-moment carrier with
no divided-difference kernel. Put
\[
 s=a+b,\quad t=c+d,\quad x=a-c,\quad y=b-d,\quad
 u=a-d,\quad v=b-c.
\]
Then \(s-t=x+y=u+v=H\). Pack the three separated
edge readings
\[
 [\Phi_1(s)-\Phi_1(t)]
 +[\Phi_2(x^2)-\Phi_2(y^2)]
 +[\Phi_3(u^2)-\Phi_3(v^2)]
\]
into disjoint base-U digit blocks, using powers 0 through
\(2k\) for each family and a sufficiently large U as in
§1. The constant digits cancel in every word and the
kth moment identities have known zero signed total in
each family, so the Vandermonde argument also includes
the zero labels in the even-power families. The source
\(H=0\) is unchanged, and a deceptive alternative square
orientation in one family is never simply declared
physical. Complete offzero moments balance each literal
label in each family. Pair individual positive and
negative occurrences within each of the three families,
introducing at most \(3k\) independent variables.
Different pair variables may have the same actual value;
dropping that equality can only increase the count.

For the purpose of the linear rank count, select the
signs of x,y,u,v (including a convention at 0) and
regard their absolute values, not their squares, as
the variables paired by the two even-power matches.
The first incidence block \(s_i-t_i\) has rank at
least \(k/2\): no row is zero for retained \(H_i\ne0\),
and every paired variable has support in at most two
rows. Any spanning set of columns must cover all k
nonzero rows. The separate block \(x_i+y_i-u_i-v_i=0\)
has rank at least \(k/2\) by the same column argument
already on its x/y columns. The only possible
same-variable cancellation inside an x/y row would
give opposite signs with \(|x_i|=|y_i|\), contradicting
\(H_i\ne0\). Using the equations
\(s_i-t_i-x_i-y_i=0\) plus the latter block adds the
two rank lower bounds, since the latter has no
s/t columns. Thus admissible actual label vectors lie
in a real subspace of dimension at most \(2k\).
The six signed labels recover the four literal roots
linearly and uniquely (for example
\(2a=t+x+u,\ b=s-a,\ c=a-x,\ d=a-u\)).
Consequently choose at most \(2k\) independent *raw
root coordinates*, each with at most n possibilities;
the remaining coordinates are fixed. The number of
sign and pairing choices depends only on k. This again
gives \(O_k(n^{2k})\) without a CRT or private support
hypothesis for this second carrier. Its six kernels
are the actual edges of the four-root graph; no
high-degree divided difference has to be moved across
a sparse inner weight.

The corresponding two-family assertion is false for
general literal stocks: fixing s,t,x,y leaves the
translation \((a+w,b-w,c+w,d-w)\), so a contiguous box
can have order \(n^5\) two-word off-equality collisions.
For the even one-gap quadratic odd-sign cancellation,
the alternative branch \(a-c=-(d-b)\) contributes
a genuine coherent shadow (the other additive
pairing). Separating it by an ordinary linear phase
removes the odd cancellation on the same near-zero
strip. Neither observation bounds the three-family
kernel on an independently useful active angle.

A lighter third marker also closes the rank count:
keep the first two separated families and add
\(a\,G(H)\) with packed \(G(H)\) containing the powers
\(H^j\), \(1\le j\le k\). This is identically zero on
the desired source. After pairing the first two
families, the individual linear maps to the actual
H-vector have ranks \(r_S,r_X\ge k/2\). Let their
image intersection have dimension \(r_H\); equating
the H-vectors costs \(r_S+r_X-r_H\) dimensions.
If the literal nonzero H-vector has L different
levels, freeze its index partition. This imposes at
least \(\max(0,r_H-L)\) further conditions on the
H-vector. The shared rank space before these
constraints contains \(2k\) pair variables and k
free raw translations a. The new packed identities
give \(\sum_{i:H_i=H_*}\varepsilon_i a_i=0\) for each
level, by the nonzero-level Vandermonde. These are
L independent equations in the k free translations,
since the supports are disjoint. The remaining
dimension is at most \(3k-r_S-r_X\le2k\).
With the fixed level and orientation partitions,
the same raw-coordinate count applies. This marker
couples only one root with the exact physical error
and is not assumed independent of the two typed edges.

A simpler one-family receiver also gives a fixed-power
noise margin, though not the full \(n^2\) scale. Use
\(\Phi(s)-\Phi(t)+aG(H)\), with G again packing powers
1 through k. The exact s/t match has k pair labels;
write \(F\ge n^2\) for a common bound on the two
true sum energies. Each unconditioned pair label
has total weight at most F by Cauchy, and a specified
value has pointwise weight at most \(n^2\).
If at least \(k/3\) distinct nonzero H-levels occur,
select at least half that many levels with the
anchor a_i on distinct s-label variables: each such
variable appears at most twice, so simple greedy
selection works. The Vandermonde anchor fixes one
a at each selected level (all other translations fixed),
deleting one sum multiplicity factor at each selected
label and replacing its F budget by \(n^2\).
If fewer H-levels occur, the rank at least \(k/2\)
of the H-incidence map forces at least \(k/6\)
independent label restrictions; after fixing free
labels each pivot value is forced at cost \(n^2\).
Both cases give \(O_k(F^k(n^2/F)^{k/6})\) for the
complete offzero moment. This version factors one pair
entirely through the literal sum t; it is a potential
signed receiver, not independent control on a special angle.
