# Exact vertical expansion at fixed order on full polynomial digit charts

**Proved on the stated class.** The
[leading-image receiver](original-rich-cubic-dilates-and-many-polynomial-digits.md)
lost the size of the top homogeneous image. Here there is **no top
image assumption** and even the final integer output may be polynomial
rather than linear in the digits. Moreover one **positive**, fixed-order
sum fibre has nearly cubic size with **both** lower moments fixed.
This replaces logarithmic order in the
[general vertical statement](../notes/original-logarithmic-fold-vertical-cubic-expansion.md)
on these inputs, not on arbitrary sparse sets. The scalar eighth-moment
node is still open.

## 1. Statement

Fix positive integers \(m,r,d,e\), a height exponent \(C\), and an
integral cubic \(f\) of nonzero leading coefficient. Let \(p\to\infty\)
through primes, \(N=p^m\), and use canonical representatives \([t]_p\).
Take arbitrary field polynomials \(P_i\) in \(m\) variables of degree
at most \(d\), and any real polynomial \(Q\) of degree at most \(e\).
They can all vary with the prime. Suppose that on
\(U\subseteq\mathbb F_p^m,\ |U|=N^{1-o(1)}\), the readings
\[
        x(u)=Q([P_1(u)]_p,\ldots,[P_r(u)]_p)
\]
are distinct integers in \([-N^C,N^C]\). Put \(X=x(U)\), and
\(G(w)=(w,w^2,f(w))\). For every \(\epsilon>0\), some **fixed** \(k\)
depending only on the fixed parameters and \(\epsilon\) satisfies
\[
  \boxed{\quad
   \max_{s,t}\big|\{v:(s,t,v)\in kG(X)\}\big|
                        \ge N^{3-\epsilon}\quad}                       \tag{1}
\]
eventually. The \(k\) summands are genuine, positive-sign choices,
with repetitions allowed. It is enough that there are
\(N^{1-o(1)}\) distinct integer outputs of the required height, by
selecting one index per value.

For instance \(x(u,v)=[u]_p+p[v]_p+p^3[u^2+v^2]_p\) on a
full-exponent subset of the plane has just \(p\) possible top readings
on \(N=p^2\) indices. The previous top-only argument by itself would
give exponent at most \(3/2\) in this example, not \(3\).

We first prove two reusable facts, then supply their hypotheses by
counting **actual pairs**, without specifying a preferred digit.

## 2. Vector lists imply one large exact vertical slice

In this section only assume \(X\) consists of integers of the indicated
height. Fix \(w_*\in X\), and suppose that for every \(w\in W\subset X\)
at a common scale \(R=N^{\gamma+o(1)}\) with fixed
\(\gamma>0\) there is a list \(A_w\subset[-R,R]\cap\mathbb Z\)
of size \(\ge R N^{-o(1)}\) uniformly, and a translate \(s_w\) such that
\[
       s_w+A_w g(w)\ \subset B,\qquad
       g(w)=G(w)-G(w_*),\qquad B=k_0G(X)-k_0G(X),                     \tag{2}
\]
with fixed \(k_0\). For every fixed \(0<\tau<\gamma\) there is a
bounded \(L\) such that, if \(|W|\gg N^\tau\),
\[
  \big|\{v:(0,0,v)\in LG(X)-LG(X)\}\big|
               \ge |W|^3 N^{-3\tau-o(1)}.                             \tag{3}
\]
In the bounded lower-bound case the zero word suffices.

Indeed, shorten each list to a best interval of length
\(S=\lfloor N^\tau\rfloor\), subtract a present label, and retain
\(A'_w\subset[-S,S]\) of size \(S N^{-o(1)}\), with
\(A'_w g(w)\subset B-B\). Remove \(w_*\). Choose a maximal list
\(g(w_i)\), \(1\le i\le h\), with no nonzero integral relation of
coefficient height at most \(2S\). The rank \(h\) is bounded in
terms of \(C,\tau,f\): for any fixed number \(l\le h\) of these
vectors all \((S+1)^l\) combinations with coefficients \(0,\ldots,S\)
are distinct integer triples of height \(O_{f,l}(S N^{3C})\).
This is impossible for a sufficiently large fixed \(l\).
Maximality gives for every nonremoved \(w\), including the chosen ones,
\[
           j g(w)=\sum_i e_i g(w_i),\qquad
            1\le j\le2S,\quad |e_i|\le2S.                            \tag{4}
\]
Pick a single \(j\) covering \(\gg |W|/S\) distinct roots.

On the full-rank sublattice of \(\mathbb Z^h\) where every coordinate of
\(\sum_i e_i g(w_i)\) is divisible by \(j\), the map
\(\pi(e)=\sum_i e_i g(w_i)/j\) is integral. Use the symmetric
box \(C_0=[-2S,2S]^h\). The addresses from (4) have the prescribed
three readings on differences, including the fixed cubic \(f\).
By [exact vertical convex occupancy, §1 (2)](original-vertical-convex-occupancy-projected-cubic-spectrum.md),
at least \((|W|/S)^3N^{-o(1)}\) **different** readings
\((0,0,v)\) occur in this lattice box. This is a statement about the
full convex slice; its values need not yet be genuine sums.

For each such \(v\) take one address \(e(v)\). Independently choose
\(t_i\) uniform integers in \([-3S,3S]\). For each \(v\) the probability
that \(e_i(v)+t_i\in A'_{w_i}\) for all \(i\) is \(N^{-o(1)}\),
because \(h\) is bounded. Fix one shift hitting at least that fraction.
For all retained readings the actual vectors
\[
    \sum_i(e_i(v)+t_i)g(w_i)\in h(B-B)
\]
have identical lower coordinates, and subtracting any one of them
gives \((0,0,j(v-v_0))\). The latter readings are distinct and in
\(2h(B-B)\), proving (3) with \(L=4hk_0\). Padding by equal summands
on both sides allows a uniform fixed upper choice of \(L\).

## 3. Dense polynomial stencils supply the entire secant

Suppose a vector polynomial \(P(z)=\sum_{j=0}^D c_j z^j\) of fixed
degree at most \(D\), with arbitrary real coefficients in
\(\mathbb R^3\), satisfies \(P(z)\in G(X)\) on
\(E\subset[-H,H]\cap\mathbb Z,\ |E|\ge H N^{-o(1)}\), where
\(H=N^{\eta+o(1)}\) and \(\eta>0\) is fixed. We claim
\[
       s+A(P(1)-P(0))\subset k_0G(X)-k_0G(X),\quad
       A\subset [1,H]\cap\mathbb Z,\quad |A|\ge H N^{-o(1)},           \tag{5}
\]
for some translate and \(k_0\) bounded in terms of \(D\) only.
The coefficients need not be integers. The application will take both
endpoints in the genuine set.

Prove by descending induction \(j=D,\ldots,1\) that
\(s_j+c_j A_j\) belongs to a bounded balanced signed fold of \(G(X)\)
with \(A_j\subset[-C_D H^j,C_D H^j]\cap\mathbb Z\) of size
\(H^j N^{-o(1)}\). The mixed difference on a genuine additive
\(j\)-cube in \(E\), with starting point \(z\) and increments \(h_i\),
is the actual balanced word
\[
       c_j\, j!\prod_i h_i + \sum_{l>j} c_l u_l,\qquad
       u_l=\Delta_{h_1}\cdots\Delta_{h_j} z^l,\quad
       |u_l|\le 2^D H^l.                                              \tag{6}
\]
There are \(H^{j+1}N^{-o(1)}\) or more such cubes with all increments
nonzero. To see this use the cyclic group of order \(8H+1\), iterate
Cauchy (\(\|1_E\|_{U^j}\ge |E|/(8H+1)\)), and lift the parallel
edges: each oriented increment has the same integer representative in
\([-2H,2H]\). Cubes with a zero increment cost \(O_D(H^j)\).

For each \(l>j\), independently shift \(u_l\) by an integer \(b_l\)
in \([-(2^D+C_D)H^l,(2^D+C_D)H^l]\). Averaging gives one choice
for which \(u_l+b_l\in A_l\) simultaneously on at least an
\(N^{-o(1)}\) fraction of those cubes. Subtract their previously
realized words \(s_l+c_l(u_l+b_l)\) from (6). The result is a
bounded balanced word with the sole variable reading
\(c_j j!\prod_i h_i\) and a single fixed translate. At the top
degree there is nothing to subtract. Each nonzero product has
\(N^{o(1)}\) ordered signed factorizations by the fixed divisor bound
and \(O(H)\) possible starting points. Hence there are
\(H^j N^{-o(1)}\) distinct **labels** \(j!\prod h_i\) in the indicated
range, whether or not \(c_j=0\). Take \(C_D\) large enough in terms
of \(D\). This proves the induction.

Finally, shift \(t\in[1,H]\) independently into each \(A_j\) using
offsets of size \(O_D(H^j)\). On average \(H N^{-o(1)}\) choices
of \(t\) work simultaneously, so fix such offsets. Sum the corresponding
words. Their common slope is exactly \(\sum_{j\ge1} c_j=P(1)-P(0)\),
which proves (5). Retaining just the highest coefficient would not
give this slope.

## 4. Actual pairs on a dense polynomial digit chart

Here is the pair supply needed to use (5). Take an arbitrarily small
fixed \(\eta>0\), let \(H=\lfloor N^\eta\rfloor\), and define the
vector over \(\mathbb F_p\)
\[
 \Psi_{ij}(a,b)=[z^j]P_i(a+z(b-a)),\qquad
              1\le i\le r,\quad 1\le j\le d.
\]
It vanishes on \(a=b\). Write \(V\) for the field span of its image.
Inside \(V\), let \(B_c\) be the box cut out using centered representatives
by
\[
                |\langle v_{ij}\rangle_p|
                \le c\,pN^{-\eta}H^{-j}/(8d).
\]
Write \(\rho=|B_1|/|V|\). For \(\eta\) sufficiently small,
\[
   \rho\ge N^{-O_{r,d}(\eta)},\qquad |B_c|\ll_{c,r,d}|B_1|
                  \quad(c\ge1\ \text{fixed}).                       \tag{7}
\]
Indeed partition field coordinates into intervals of the basic radii.
A most populated joint box in \(V\), translated by one of its points,
lies in \(B_1\), and only boundedly many such boxes cover \(B_c\).
This also handles a span with redundant coordinates. Assume
\(p>d\), \(H\ll p\), and all basic radii tend to infinity.

Delete from \(U\) the indices with a nonconstant \(P_i\) within
\(pN^{-\eta}\) of either endpoint of the canonical interval, including
zero. The elementary polynomial zero bound costs
\(O_{r,d}(N^{1-\eta}+N/p)\) since each value has
\(O_d(N/p)\) preimages. Denote the remaining set by \(U'\) and its
density in the full space by \(\alpha=N^{-o(1)}\).

**Pair estimates.** There is a constant \(c_d>0\) independent of all
the field coefficients such that
\[
 \begin{split}
  |\{a,b\in U':\Psi(a,b)\in B_2\}|
      &\ge N^2(\rho\alpha^2-O_d(p^{-c_d})),\\
  |\{a,b\in\mathbb F_p^m:\Psi(a,b)\in B_c\}|
      &\ll_{c,r,d} N^2(\rho+p^{-c_d})\qquad(c\ge1\text{ fixed}).     \tag{8}
 \end{split}
\]
For the first estimate use
\(K(v)=|B_1\cap(B_1+v)|/|B_1|\), bounded by \(1_{B_2}\).
Its normalized Fourier coefficients on \(V\) are nonnegative, sum to
one, and the zero coefficient is \(\rho\). For a functional \(\lambda\)
on \(V\), either \(\lambda\Psi=A(a)+B(b)\) is separated, in which case
it equals \(B(b)-B(a)\) by the diagonal identity and its average against
the two copies of \(1_{U'}\) is nonnegative after exponentiation, or
it has a mixed monomial. In the latter case Cauchy in \(b\) reduces
the square of the normalized absolute average to the mean over \(a,a'\)
of
\[
     \left|\mathbb E_b e_p(\lambda\Psi(a,b)-\lambda\Psi(a',b))\right|.
\]
The phase here is nonconstant in \(b\) except on \(O_d(1/p)\) of the
pairs \(a,a'\): one of its positive-degree coefficients is a nonzero
polynomial in \(a,a'\).

For completeness, a nonconstant degree \(l\le d\) polynomial in a
fixed number of variables over the field has normalized complete
sum \(O_d(p^{-1/2^{l-1}})\). Difference \(l-1\) times by Cauchy with
independent uniform vector increments. The resulting linear part is
nonzero except on \(O_d(1/p)\) of increment choices: the top form
polarizes nontrivially since \(p>l\). Linear orthogonality proves the
bound (the linear case is zero). Thus the mixed error in (8) is
power-small. For the upper estimate use instead a constant multiple
of the same autocorrelation with \(B_{2c}\) in place of \(B_1\).
It majorizes \(1_{B_c}\) because the overlap contains \(B_c\) there,
and (7) controls the constant. All nonzero functionals now give
nonconstant complete phases by the definition of \(V\) and the
diagonal identity. This proves (8).

Take \(\eta\) so small that \(p^{-c_d}=o(\rho\alpha^2)\).
For every pair counted on the first line, set \(h=b-a\). For
\(-H\le z\le H\) all the canonical lifts are exactly
\[
       [P_i(a+zh)]_p=[P_i(a)]_p+
                    \sum_{j=1}^d \langle\Psi_{ij}(a,b)\rangle_p z^j. \tag{9}
\]
Indeed the total correction has size at most \(pN^{-\eta}/4\);
the constant digits are unchanged. Hence \(G(x(a+zh))\) is given
there by a vector polynomial of degree \(\le3de\).
Only the readings at indices in \(U'\) need be integers.

**The selected pairs really see dense stencils.** Put
\(D(a,h)=\{z\in[-H,H]\cap\mathbb Z:a+zh\in U'\}\).
Each selected pair with \(|D(a,h)|<L\) sends one mark to each
\((a+th,h)\) for \(0\le t<H\). At every such marked start, the
new positive Taylor coefficients are
\(\sum_{l\ge j}\binom lj t^{l-j}\Psi_{il}(a,b)\) in the field, so
the corresponding pair lies in \(B_c\) for one fixed enlarged \(c\).
There are \(O(\rho N^2)\) receiving positions by (8). A position
receives at most \(L\) marks: relative to any one sender all the
other start offsets are in its \(D\), counted by their integer
offsets. This also bounds multiplicities for \(h=0\).
Thus sparse pairs number \(O(\rho N^2 L/H)\). With
\(L=c'\alpha^2 H\) for a small enough constant \(c'>0\), there remain
\(\gg\rho\alpha^2 N^2\) pairs with dense stencils. In particular some
**single actual source** \(a\) has
\[
        N^{1-O_{m,r,d}(\eta)-o(1)}
\]
or more different targets \(b\), all with \(|D(a,h)|\ge H N^{-o(1)}\).

## 5. Transfer to positive fibres and to the scalar spectrum

Apply (5) along each of these genuine stencils. Since the endpoints
are \(z=0,1\), the slopes are precisely \(G(x(b))-G(x(a))\).
Equation (3) with \(0<\tau<\eta\) now forces
\(N^{3-O_{m,r,d}(\eta)-3\tau-o(1)}\) distinct signed readings with
both lower moments zero. The fold is fixed after the small parameters
are chosen.

Here are details ensuring **positive** rather than only signed
readings. Translate \(G(X)\) by one of its elements to a set \(Z\)
containing zero, and let \(Z_0\) be its projection to the first two
coordinates. For any fixed \(l\ge1\), the sum of \(lZ\) and one
vertical set in \(LZ-LZ\) lies in \((l+L)Z-(l+L)Z\); using one
representative of each projected word gives
\[
 |(l+L)Z-(l+L)Z|\ge |lZ_0| N^{3-O(\eta)-3\tau-o(1)}.                  \tag{10}
\]
Take \(\eta,\tau\) to make the total losses \(<\epsilon/3\)
eventually. Put \(a=l+L\). By Ruzsa's triangle inequality
\(|aZ-aZ|\le |2aZ|^2/|aZ|\), so \(|2aZ|\ge |aZ-aZ|\)
need not hold. Instead choose \(l\) with both
\[
             |2(l+L)Z|\le N^{\epsilon/4}|lZ|,\qquad
             |2(l+L)Z_0|\le N^{\epsilon/4}|lZ_0|.
\]
Such an \(l\) in a **bounded** list exists by iterating
\(l\mapsto 2(l+L)\) from \(1\): the product of the two sizes is
nondecreasing and at most \(N^{O_C(1)}\) for any fixed number of
iterations. Thus
\[
       |aZ-aZ|\le N^{\epsilon/4}|2aZ|,\qquad
       |2aZ|/|2aZ_0|\ge N^{3-\epsilon}.
\]
Pigeonhole gives (1), padding to a uniform bounded order if needed.
The signed statements also yield equally many different defects for
the pure cube, since the two lower readings cancel exactly.

In particular some fixed positive fold of \(f(X)\) has size at
least \(N^{3-\epsilon}\), even on **any** full-exponent subcollection
of the indices. This contradicts a host of size \(N^{3-\delta}\)
and subpower doubling for any fixed \(\delta>0\), by Plünnecke–Ruzsa.
By [true high-set extraction, §4](original-curved-chart-power-defect-supplier.md),
the true scalar band \(|F|\ge N^{1-o(1)}\) therefore has measure
at most \(N^{-3+o(1)}\), and contributes at most \(N^{5+o(1)}\)
to \(T_8\). The same even-moment extraction applies under complex
weights of modulus at most one by domination by the unweighted counts.
The usual \(T_4\le N^{2+o(1)}\) cut at a sufficiently slowly falling
full-exponent amplitude then gives \(T_8\le N^{6-\nu}\) for some
fixed \(\nu>0\) at fixed chart and height parameters, as in
[the previous scalar application, §2](original-rich-cubic-dilates-and-many-polynomial-digits.md).
There is no assertion here about the full \(N^5\) upper bound on
intermediate amplitudes.

## 6. Checks and boundary

The [exact finite controls](../experiments/original_full_digit_vertical_pairs.py)
track a two-index example with deficient top image, moved Taylor
coefficients and actual wraps; a second genuine chart tests all six
descending vector coefficients and simultaneous shifts. The tiny
six-level example ends with just one common label; it tests identities,
**not** asymptotic abundance. In a separate vertical lattice control
we check real landed readings also with denominator seven. The interval
\(1,\ldots,30\), \(f(x)=x^3\), has actual \(T_8=35720986\).
For the interval family all fixed score folds fit in \(O_k(N^3)\)
positions and Cauchy gives \(T_8\gg N^5\), so neither exponent in
this calibration can be improved in general.

The remaining supplier question is genuine. For an arbitrary sparse
input no such dense polynomial digit parameterization, nor comparable
collection of dense true stencils, has been proved. An arbitrary
lookup table on \(p\) indices may have degree comparable to \(p\);
substituting that for fixed \(d\) is invalid. A falsifiable next
test is whether a true large-spectrum low-growth core supplies dense
secant stencils through a bounded number of **real** fractional
polynomial coordinates, where field orthogonality in (8) no longer
applies.
