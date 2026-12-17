# Augmented genuine background shapes and two true times

17 December 2026 UTC. **Unconditional bounds on specified lifted
sectors of S01, not a proof of S01.** The
[thin/thick projection](polylog-friable-energy-background-projection.md)
gave a shape count of unmarked translated **second** endpoints.
The present augmentation also requires each first endpoint
\(W\) and its independently chosen second anchor \(W'\) to be
actual selected witnesses. Thus an actual additional time
\(t=W-W'\) propagates to *all* their true background second
ends. A high augmented shape now forces many genuine large
two-time fibers; some shape or aligned-time sectors have
powered upper bounds. No such alignment is forced in general.

Keep the actual native pair \(C,D\) and nonzero physical time
\(h=CDj\). The original graph uses \(x\in X_h,z\in Y_h\), with
both genuine time translates in their stocks and rich literal
color \(b=Cx-Dz\). As in the previous projection, fix exactly
\(K=\lfloor T^{b_*-\epsilon}\rfloor\) genuine background
witnesses per actual label pair and retained color, with
the same choices whenever the color recurs. Denote the set of
their first endpoints at an actual edge by \(\mathcal W(x,z)\).
Each background second endpoint is uniquely \(V=W-b\), and
both are real members of the true unmarked stock. The comparison
scale is \(L_0=\mathcal E T^{-t_{\rm lab}}\); here
\(t_{\rm lab}=\log_T|\mathcal I|+o(1)\) is the label exponent,
not the additional physical time \(t\).

## 1. A genuinely enlarged thick shape forces many large second times

Fix one actual \((C,D,h,x,W)\) fiber. Its \(m\) right neighbors
are real \(z\in Y_h\) with \(W\in\mathcal W(x,z)\). For an
ordered distinct tuple \(\mathbf z=(z_1,\ldots,z_r)\), define
\[
 \widehat{\mathcal B}(x,\mathbf z)
                  =\bigcap_{i=1}^r \mathcal W(x,z_i).
\]
This really includes \(W\) in the present fiber.
Writing \(J_i=z_i-z_1\) and \(b_1=Cx-Dz_1\),
every first endpoint \(W'\in\widehat{\mathcal B}\) has
\(V'_i=W'-b_1+D J_i\) genuinely in the background stock,
and the pair is among the selected witnesses on that edge.
The unaugmented shape count on the \(V'_i\) alone does
**not** impose \(W'=V'_1+b_1\) smooth. In every previous
thin-shape upper one can replace the unaugmented capacity by
this genuine augmented capacity: for a fixed actual
\(x,\mathbf z\) it counts exactly the eligible first
endpoints, with no new multiplicity. In particular the
same thin-capacity sector is paid with this tighter test.

Now suppose a fraction at least \(T^{-\theta}\) of the
ordered distinct \(r\)-tuples in this actual thick fiber
have augmented capacity at least \(Q\), where \(r\ge2\)
is fixed and \(m,Q\) are polynomially large. For each
actual alternative \(W'\ne W\) put
\(c(W')=\#\{z\text{ in this fiber}:W'\in\mathcal W(x,z)\}\).
There are two exact ledgers:
\[
   \sum_{W'\ne W}c(W')=m(K-1),\qquad
   \sum_{W'\ne W}(c(W'))_r
      =\sum_{\mathbf z}(|\widehat{\mathcal B}(x,\mathbf z)|-1)
      \gg_r T^{-\theta}Qm^r.                               \tag{1}
\]
The equality on the first line uses exactly \(K\) selected
true witnesses at each of the actual edges. For
\(H=c_r m(QT^{-\theta}/K)^{1/(r-1)}\) with a sufficiently small
fixed \(c_r>0\), the contribution from \(c(W')<H\) is
at most \(H^{r-1}m(K-1)\), at most half the second lower.
Since each remaining summand is at most \(m^r\), there
are \(\gg_r QT^{-\theta}\) actual choices \(W'\) with
\(c(W')\ge H\). If a short lower threshold falls below one,
the assertion about positive common completions remains
valid; the powered version is used with \(H\) large.

Each such \(W'\) gives a different nonzero real \(t=W-W'\),
and not merely the original fixed \(r\) copies: it has
at least \(H\) genuinely shared \(z\) starts at the original
physical time \(h\). The true background endpoints are
\(W,W-t,V_i,V_i-t\) with \(V_i=W-Cx+Dz_i\).
All \(V_i\) are distinct, and \(W\) is not one of them
because every edge color is nonzero. In particular the
full unmarked time row at this \(t\) contains at least
\(H+1\) starts. For large fixed \(r\) the exponent loss
from \(m\) to \(H\) can be made arbitrarily small in
this lower bound. This is genuine synchronized background
time, rather than a consequence claimed from independent
raw rich colors.

Several relative-time sectors can already be deleted
inside this lower family. At fixed actual \(h,x,W\),
potential \(t\) in an arbitrary prescribed interval of
length \(J\) and one residue modulo \(P\) give at most
\(T^{o(1)}(1+J/P)^{1/3}\) possible true \(W'=W-t\).
This is the actual smooth short-progression cap, not a
claim that \(t\) itself is smooth. Thus \(t=0,\pm h\),
finitely many fixed slopes, and short windows about
these times can be excluded whenever that capacity is
power-small compared with \(QT^{-\theta}\). On the
weighted ledger \(\sum c(W')\) the same capacity costs
at most \(m\) times it; if the chosen window depends on
an already exposed right vertex one uses this weighted
version and divides only by the actual allowed high
codegree. Also
\(|t/\gcd(h,t)|\le T^\sigma\) costs at most
\(T^{\sigma+o(1)}\) time choices, because the literal gcd
divides the known nonzero \(h\). Large \(\gcd(h,t)>T^a\)
costs at most \(T^{(1-a)/3+o(1)}\) true \(W'\) by
divisor-many choices of a witnessed divisor of \(h\)
and the real progression. These are explicit relative-time
debits; they do not force the two times to be independent
random variables.

## 2. The genuine two-time factorial ledger

Write \(B_t=\{u:u,u-t\in B\}\) for the true unmarked temporal
row (one may enlarge \(B\) to the whole smooth stock for an
upper). At fixed actual \(C,D,h,t,x,W\), the exact selected
fiber size is
\[
 \widehat m_{h,t}(x,W)=
 \#\{z\in Y_h:\ W,W-t\in\mathcal W(x,z)\}.
\]
It has \(W\in B_t\) and every completion satisfies
\(Dz+W-Cx\in B_t\). For a positive upper, at fixed
\(\kappa=W-Cx\) set
\[
 M_{D,h,t}(\kappa)=\#\{z:\ z,z-h/D\in S(T/D),\
                          Dz+\kappa,Dz+\kappa-t\in B\}.
\]
This enlargement no longer imposes the particular chosen
\(W\) test; it is an **upper** for the original positive
count, not a way to produce a second witness. Define
\(A_{D,J}=\#\{z:z+J_i\in S(T/D)\ \forall i\}\) and
\(B_{D,J}=\#\{v:v+DJ_i\in B\ \forall i\}\) with ordered
distinct \(J_i\) starting at zero. Then for fixed \(D\)
\[
 \sum_{\substack{h\ne0:D\mid h,\ t\ne0\\\kappa\in\mathbb Z}}
         (M_{D,h,t}(\kappa))_r
            =\sum_J (A_{D,J})_2(B_{D,J})_2 .                \tag{2}
\]
Indeed the two distinct marked anchors are \(z_1,z_1-h/D\);
the two distinct unmarked anchors are
\(Dz_1+\kappa,Dz_1+\kappa-t\). Each side supplies
its own true translation of the same literal spatial shape.
They recover both times and \(\kappa\). The equal-time
diagonal is not silently identified with either point
diagonal; the only zeros removed here are literal
\(h=0\) and \(t=0\). At fixed actual \(D,h,t,\kappa\)
one can lift back through only divisor-many \(C\mid h\),
and at most \(\min(N_X(h),|B_t|)\) choices of actual
\(x\), since \(W=Cx+\kappa\) is then determined. This keeps
track of the omitted anchor honestly.

The background marginal has a true no-menu-tax bound:
\[
 \sum_{D,J}(B_{D,J})_2
       \ll T^{o(1)}\sum_{t\ne0}(r_B(t))_r.                  \tag{3}
\]
Transpose into an actual ordered tuple of distinct members
of \(B_t\). Its nonzero second-minus-first difference
must be a multiple of \(D\), yielding only divisor-many
native \(D\). There is no claimed symmetric saving merely
from a fixed *cofactor* shape \(J\) independent of \(D\).
On the marked side after fixing the genuine nonzero
physical \(h\) it is the **opposite** label \(C\mid h\)
which is recovered by divisors, and the actual smooth
native \(D\) menu is then summed as in the first and second
row ledgers.

**A double-time powered sector.** Suppose the counted
region has actual time-row caps
\(N_X\le T^{\nu_X},\,N_Y\le T^{\nu_Y},\,|B_t|\le T^{\nu_B}\)
up to subpower factors. Put \(\nu_L=\min(\nu_X,\nu_B)\).
On true shape boxes \(A_{D,J}\le T^a,\ B_{D,J}\le T^b\),
the sum of the genuine lifted factorial counts is bounded
by
\[
 \mathcal E T^{\nu_L+
  \min\{\,2b+(r-2)\nu_Y-(\beta-1/3)v_D,\,
                2a+(r-2)\nu_B\,\}+o(1)}.                  \tag{4}
\]
For the first bound, for a fixed actual ordered marked
tuple there are at most \(B_{D,J}^2\) pairs of background
anchors, and then the left anchor has the bound described
above. Sum the actual marked \(r\)-tuple count at fixed
\((C,D,h)\) using \((N_Y)_r\le
T^{(r-2)\nu_Y+o(1)}N_Y^2\) and the true aggregate second
row moment. This uses an **actual** marked cap, not an
enlarged full-stock cap. For the second bound the full
marked shape restriction gives at most \(A_{D,J}^2\)
pairs of marked anchors. Transpose the true background
pair with its actual \(t\) cut as in (3), using
\((|B_t|)_r\le T^{(r-2)\nu_B+o(1)}r_B(t)^2\).
Both steps permit dropping masks only in an upper.

In a thick original sector \(m\ge T^\kappa\), if
\(T^{-\theta}\) of its actual \(r\)-tuples have at least
\(T^\omega\) second witnesses satisfying all these box
conditions, its **original enriched mass** is bounded by
(4) divided by \(T^{(r-1)\kappa+\omega-\theta}\), up to
constants. Compare to \(L_0K\) for this debit. If instead
one assesses the *entire* double-augmented law on individual
original edges, it has exactly \(L_0K(K-1)\) as its required
scale, not \(L_0K\). Normalization by a high augmented
support must occur only once. This pays high augmented
shapes when one of the true complete-shape axes is
sufficiently thin; a small time-row size by itself does
not imply a small full shape menu.

There is also a time-alignment variant. If each true
\(t\ne0\) permits at most \(T^\sigma\) actual \(h\)
(for example \(h=t,-t\) or a fixed finite set of slopes),
the sum of genuine lifted factorials is at most
\(\mathcal E T^{\nu_L+\sigma+\nu_Y+(r-2)\nu_B+o(1)}\).
Indeed take the ordered distinct background \(V_i\in B_t\);
their nonzero real differences fix divisor-many \(D\),
the restricted \(h\) then fixes which marked row is used,
and its first start has at most \(N_Y\) choices. The
unmarked tuple costs its true row energy as in (3).
If instead each \(h\) permits at most \(T^\sigma\)
actual \(t\), the symmetric order of exposing the real
spatial shape gives the bound
\(\mathcal E T^{\nu_L+\sigma+\nu_B+(r-2)\nu_Y-(\beta-1/3)v_D+o(1)}\)
by the marked row budget. If the permitted \(h\) lie
in short intervals at fixed \(t\) one may also count their
actual multiples of the recovered \(D\). These absolute
bounds and the conditional real time-window debit from
Section 1 are distinct comparisons.

## 3. True cross determinant and its alignment cases

At any completion put \(g=h/D\) and
\(V=Dz+\kappa\). The cross determinant of the two actual
time pairs is
\[
 \Delta(z)=z(V-t)-(z-g)V
             =(h-t)z+g\kappa.                              \tag{5}
\]
For \(t=h\) it is a real nonzero constant \(g\kappa\)
(the original projected shift \(\kappa=W-Cx\) is a true
\(CD\)-unit). Equivalently, in the enlargement, both
time layers belong to the same literal intersection
\(S(T/D)\cap\{z:Dz+\kappa\in B\}\). For \(t=-h\) the
same interpretation follows by exchanging the two true
background anchors; the signed shift and \(\kappa\)
must both be updated. In the generic case
\(\Delta(z_2)-\Delta(z_1)=(h-t)(z_2-z_1)\) is a
true nonzero product at distinct actual completions.
It recovers the literal relative time from the two
true spatial roots and determinants. It is not a
short-coefficient identity involving hypothetical
smooth middle corners.

For a concrete short-address sector, fix two true
cofactors \(z_1\ne z_2\) and determinant intervals
\(I_i\) of lengths \(H_i\). The time is then in an
adaptively centered real interval of width at most
\((H_1+H_2)/|z_1-z_2|\), by subtraction in (5).
With fixed \(W\), \(W'=W-t\) is a true smooth number
in precisely such a window, so one bounds its actual
short-progression capacity, not that of an imagined
smooth \(t\). One can also keep both smooth anchors
when neither is exposed. Indeed the determinant
equations in \((W,W')\) have respective rows
\((g-z_i,z_i)\) with nonzero determinant
\(u=g(z_2-z_1)\). For a prescribed congruence pair
modulo \(P\), differences of any two solutions are
killed by \(u\) modulo \(P\); each individual
coordinate therefore lies in one class modulo
\(P/\gcd(P,u)\), if soluble. The first-anchor
interval from the actual inverse matrix has width at
most \((|z_2|H_1+|z_1|H_2)/|u|\).
Given the first anchor, the second has width at most
\(\min_i H_i/|z_i|\) and step at least
\(P/\gcd(P,z_1,z_2)\). The reverse order uses the
analogous widths with \(|z_i-g|\) and the corresponding
true gcd; these time-layer cofactors are positive.
Two actual short-progression caps in either order give
an absolute upper on the solutions. If sampling both
anchors from a full selected true reference color row
one can divide by its appropriate ordered witness
count; if the anchors were drawn from an arbitrary
augmented subfamily, do not divide by an unproved
row richness. This is a paid narrow determinant sector
when the resulting capacity is smaller than its genuine
lift lower, not a forced restriction on general times.

Thus the high augmented branch really does furnish
a polynomial family of large double-time fibers and
a genuine nonzero determinant factorization away from
coincidence. The available estimates pay various
thin-shape, time-aligned, or narrow determinant modes.
They do not bound the unrestricted independent,
nondegenerate double-time mass, nor the whole S01
receiver.

[Finite replay](../experiments/polylog_friable_augmented_double_time.mjs)
checks the exact selected-anchor factorial lower,
both real time coordinates, position recovery and
determinant congruences, and the all-menu transpose
including aligned cases.
