# Support — the exact weighted frame cost in relative native TT*, and its abstract saturation

**Operator statement, not a scalar bound.** This concerns the relative
TT* in [the fixed-voltage/coherent-source audit](support-c01-fixed-H-coherent-switch-audit.md):
the same additive frequency \(\xi\) and the same multiplicative character
act on the four literal edges. It does not replace that by four absolute
voltages or by the B09 quotient. Weighted dynamic peeling guarantees
many actual new source witnesses **inside** a selected positive frame,
but freezing one additional source generally spends a power. The
point-line structure specific to the actual native product
\((A_d-A_q)(B_d-B_q)\) is additional information, not assumed here.

## 1. Exact real frame identity and the weighted two-source threshold

Use two physical index sets \(Q,D\), with their actual nonnegative
native masses \(b_q,b_d\) and physical live-edge support \(\mathcal E\).
Let \(B_Q=\sum_Q b_q\), \(B_D=\sum_D b_d\); write
\(\beta_Q=\max b_q,\ \beta_D=\max b_d\). We can normalize both
masses to at most one, or retain these symbols.
The directed literal labels on an edge are \(H(q,d)\in\mathbb F_p\)
and \(W(q,d)\in\mathbb F_p^\times\).
For one genuine frame edge \((q_0,d_0)\), the offanchor agreement graph
\(G_{q_0,d_0}\) joins \(q\ne q_0,d\ne d_0\) exactly when all four edges
are live and
\[
\begin{split}
 H(q,d)-H(q_0,d)&=H(q,d_0)-H(q_0,d_0),\\
 \frac{W(q,d)}{W(q_0,d)}&=\frac{W(q,d_0)}{W(q_0,d_0)} .
\end{split}                                                    \tag{1}
\]
The two values on the right are genuine frame values, never fresh
labels chosen independently for candidate edges.
For \(G=G_{q_0,d_0}\), let
\(\mu=\sum_{(q,d)\in G}b_qb_d\).
If \(\mathfrak R\) is the full off-diagonal relative TT* fourth mass,
then, in ordered row/column conventions,
\[
                 \mathfrak R
                  =\sum_{(q_0,d_0)\in\mathcal E}b_{q_0}b_{d_0}\mu .
                                                                  \tag{2}
\]
Indeed \(\mu\) counts the actual opposite corners relative to this
frame. If \(\gamma\) is a shared additive character acting on
\(C_d-C_q\), its \(C\) is a vertex difference and cancels from this
balanced rectangle. It is not an extra target-plane projector
in (1).

For the graph at a single frame let \(L_d=\sum_{q:(q,d)\in G}b_q\).
The total new offdiagonal two-source, one-common-target mass is
\[
 \mathfrak M_2
   =\sum_d b_d\!\left[L_d^2-\sum_{q:(q,d)\in G}b_q^2\right]
   \ge \mu^2/B_D-\beta_Q\mu .                                  \tag{3}
\]
This is the precise diagonal obstruction: a lower for \(\mu\) at
only order \(\beta_QB_D\) does not force any common offanchor target.
If all different-source pairs have common-target weight at most
\(K\beta_D\), then (3) gives
\[
 \mu\ \ll\ \beta_QB_D+\sqrt{K\beta_DB_D}\,B_Q.                    \tag{4}
\]
The same estimate with \(B_Q^2\) replaced by the total
\(b_qb_{q'}\)-measure of an eligible source-pair relation uses only
those source pairs which can share a nonanchor target. Thus, in the
normalized \(b\asymp1/N\) regime with \(K=O(1)\), merely bounding
the fibre after freezing **any two** source rows gives \(N^{-1/2}\),
not \(N^{-1}\). A possible sufficient improvement would be that the
eligible source pairs themselves have weighted mass \(O(1/N)\),
or a genuinely different joint estimate; generic finite fibres
alone do not imply this sparsity.

## 2. What weighted peeling legitimately keeps

Within a fixed frame, repeatedly delete any row or column whose
current weighted neighbor mass is below
\(\lambda=\mu/[4(B_Q+B_D)]\). Keep the actual endpoint weights.
The total deleted edge mass is at most
\(\lambda(B_Q+B_D)=\mu/4\), since each deleted endpoint is charged
at most once. In the retained core both neighbor masses are
at least \(\lambda\). For each retained edge \((q,d)\) the true
new source witness \(q'\ne q,q_0\), obeying the same native
relative frame condition, has conditional mass at least
\(\lambda-\beta_Q\). Thus the extra source may be sampled with
a conditional law **depending on \(d\)** when this quantity is
positive. This conditional law is not an independent extra
source factor in the original character operator.

If instead an extra source is frozen for a given \(q\) before
varying the target, the elementary popularity statement is
only
\[
 \max_{q'\ne q,q_0}\ \sum_{d:(q,d),(q',d)\in G_{\rm core}}b_d
   \ \ge\  \frac{\lambda-\beta_Q}{B_Q}
                 \sum_{d:(q,d)\in G_{\rm core}}b_d .            \tag{5}
\]
The factor on the right can be a polynomial loss. If one keeps
\(\ell-1\) additional distinct sources before varying the target,
the total independent weighted mass available from the core
is at least a constant times
\(\mu^\ell/B_D^{\ell-1}\) when
\(\lambda\gg_\ell\beta_Q\): at each target exclude at most
\((\ell-1)\beta_Q\) for reused sources and apply Hölder to \(L_d^\ell\).
This still does not make those extra choices free in a norm.
In particular, bounding common-target mass by the same
\(O(\beta_D)\) for any \(\ell\) chosen sources would yield at best
a \(\beta_D^{1/\ell}\)-type conclusion from this counting alone,
weaker than (4) for \(\ell>2\).

## 3. Full-frame saturation in an abstract same-prime model

The square-root obstruction is not confined to an example with
one specially engineered frame. For an auxiliary prime
\(r\equiv3\bmod4\) take \(Q=D=\mathbb F_r^2\),
\(N=r^2\), and \(L(a,b)=(a,b,a^2+b^2)\).
Define first an auxiliary additive label
\[
 H_r(q,d)=L(q)\cdot L(d)\in\mathbb F_r .
\]
At a frame \(q_0,d_0\), its offanchor agreement relation is
\[
                (L(q)-L(q_0))\cdot(L(d)-L(d_0))=0.             \tag{6}
\]
For each \(q\ne q_0\) this is one circle or line through \(d_0\).
Different \(q\)'s give distinct projective normal directions:
if two differences of lifts from \(L(q_0)\) were proportional,
a line would meet the paraboloid in three points. Along a
nonzero direction in \(\mathbb F_r^2\) the norm quadratic has
nonzero leading coefficient, so this cannot occur. Any two of
the resulting distinct circles/lines through \(d_0\) meet in at
most one other point. For a circle this follows also by first
eliminating the shared quadratic term and intersecting a line;
the relevant norm is anisotropic in a nonzero line direction.

There is at most one circle consisting only of \(d_0\) (its
centre must be \(d_0\), a single projective normal direction).
A line has \(r\) points, and any other circle has \(r+1\)
points by the norm map from \(\mathbb F_{r^2}^\times\).
Thus every frame has \(\asymp N^{3/2}\) offanchor agreements
and pair codegree at most one. The whole ordered offdiagonal
flat count is \(\asymp N^{7/2}\).

We can move this model to an actual prime field \(p\asymp N\), and
include a simultaneous multiplicative test with very broad absolute
values. Choose \(p>N\) with \(p>4r\) (for large \(r\), Bertrand's
interval between \(N\) and \(2N\) suffices), and lift each
\(H_r(q,d)\) by its standard integer representative plus an
independent uniform bit times \(r\). Call the result \(H(q,d)\)
in \(\mathbb F_p\). Four-edge \(p\)-flatness of \(H\) is integer
flatness, since the four-term defect has magnitude \(<4r\);
it implies (6). An auxiliary \(r\)-flat offdiagonal rectangle
had standard-lift defect in \(\{-r,0,r\}\); its four different
independent lift bits now make the integer defect zero with
probability at least \(1/4\).

Choose two injective unit lists \(a_q,b'_d\) in \(\mathbb F_p^\times\).
Let \(W(q,d)=a_q b'_d\epsilon_{q,d}\), using additional independent
uniform signs. Every absolute \(W\)-value occurs at most twice
in each row or each column. At any old true four-position frame,
the simultaneous relative multiplicative test in (1) is just
the independent parity condition on its four signs, probability
\(1/2\). Therefore some full two-label matrix obeys simultaneous
relative flatness on an absolute constant fraction of the old
\(N^{7/2}\) rectangles, yet **every** new rooted graph still
has common offanchor target count at most one. The uniform
native-sized toy masses \(b_q=b_d=1/N\) yield
\(\mathfrak R\asymp N^{-1/2}\).

One can take also \(C_d\in\mathbb F_p\) injective, giving an
absolute fixed-\((C,W)\) cell cap \(1/N\) automatically. The
shared \(\gamma\) factor cancels on all the relative rectangles,
so this cap does not lower the toy relative norm. Adding row and
column pure gauges to \(H\) likewise does not change its relative
rectangles. If desired the gauges can be independent injections:
for a fixed row and output, a column permutation hits a given
value after its inhomogeneous shifts at most \(O(\log N)\)
times simultaneously for all rows and values, by the factorial
moment bound for permutation matches and a union bound.
The analogous row gauges bound column counts.

The [reproducible finite check](../experiments/check_support_relative_ttstar_peeling_obstruction.js)
uses \((r,p,N)=(3,17,9),(7,53,49),(11,127,121)\), checks
the simultaneous flat rectangles (respectively 324, 131396,
3176400 ordered) and the rooted offanchor common-target cap 1.
This is a **toy matrix obstruction**, not a source made of physical
cubic records, and its sign matrix is not the native rational
product cofactor. Relative \(W\)-ratios in it are deliberately
small sign palettes although absolute \(W\) is broad. Therefore
it shows the exact cost of purely combinatorial rooted peeling
and absolute-fibre reasoning; use of the physical native
cross-ratio relation or a different genuinely signed lower
is indispensable for an improvement.
