# C01 checkpoint — translation-matching refinement removes the square-root threshold from the heavy-strip joint Parseval lower

**Status: PROVED stronger unweighted and weighted joint nonprincipal lower on every canonical root-private CRT heavy strip. Scalar eighth remains OPEN at complete-book strictness / pair-atom TT* upper.**

The earlier heavy-strip joint Parseval checkpoint used only
\[
\sum_{\tau,H}N_{\tau,H}^2\le T^2
\]
for the principal multiplicative character. That loses a full factor equal to the strip length and creates the artificial threshold
\[
m\lesssim q^{1/2}.
\]

The frozen CRT matrix has more structure.

A strip leaf is a literal common-column vertex
\[
R_j=(U_{ij},U_{i'j})
\]
on two fixed p-rows. Both binary pair scores are congruent to the same q-column label \(j\). Therefore, in the q-native conditional record,
\[
\boxed{C(R_j)=j}
\tag{1}
\]
up to the fixed harmless score-coordinate convention.

Hence for an ordered leaf pair
\[
(j,k)
\]
the native additive score shift is
\[
\boxed{\tau_{jk}=k-j\pmod q.}
\tag{2}
\]

For every fixed nonzero \(\tau\), the relation
\[
k=j+\tau
\]
is a translation matching on the selected column set. In particular every source leaf and every target leaf occur at most once.

This gives the sharp principal-mode bound
\[
\boxed{
\sum_{\tau,H}N_{\tau,H}^2
\le
mT,
}
\tag{3}
\]
instead of \(T^2\).

Consequently the exact joint nonprincipal variance satisfies
\[
\boxed{
V_{\rm np}
\ge
T\left(1-\frac{m}{q-1}\right).
}
\tag{4}
\]

On the canonical root-private strip, all \(4m\) physical roots are distinct, so
\[
m\le n/4.
\]
The native second-prime bank is chosen inside a fixed interval in \([n,4n]\), hence
\[
q\ge n.
\]
Therefore
\[
\boxed{
V_{\rm np}\ge(3/4-o(1))T
}
\tag{5}
\]
on **every** physical heavy strip, not merely below square-root size.

Thus the former “super-\(\sqrt q\) strip” branch disappears from the projection-order ledger.

The weighted analogue is also stronger. For nonnegative ordered-pair coefficients \(a_{jk}=w_jw_k\), let
\[
P=\sum_{(j,k)\in\mathcal P}a_{jk},
\qquad
Q=\sum_{(j,k)\in\mathcal P}a_{jk}^2,
\qquad
W_2=\sum_jw_j^2.
\]
Then
\[
\boxed{
V_{\rm np}
\ge
Q-\frac{W_2P}{q-1}.
}
\tag{6}
\]
After an arbitrarily narrow constant-factor row-weight refinement
\[
w\le w_j\le(1+\varepsilon)w,
\]
and retaining \(T\gg m^2\) live nonaxis pairs,
\[
\boxed{
V_{\rm np}
\ge
Q\left(
1-\frac{(1+\varepsilon)^4m}{q-1}
\right).
}
\tag{7}
\]
For fixed sufficiently small \(\varepsilon>0\), root privacy and \(q\ge n\) give
\[
V_{\rm np}\gg Q
\]
uniformly in the strip length.

No relative-H projector is inserted after synthesis: \(H\) is the same genuine pair-atom coordinate already present in the previous joint transform.

---

## 1. Why the q-native score coordinate is the CRT column

In the frozen CRT array, cell \((i,j)\) contains one physical binary pair \(U_{ij}\) with exact integer score
\[
s_{ij}=T_{\mathbb Z}(U_{ij})
\]
satisfying
\[
s_{ij}\equiv i\pmod p,
\qquad
s_{ij}\equiv j\pmod q.
\]

A common-translate strip fixes two p-rows \(i\ne i'\) and one exact nonzero integer
\[
h=s_{ij}-s_{i'j},
\qquad q\mid h.
\]

The leaf
\[
R_j=(U_{ij},U_{i'j})
\]
is therefore a genuine q-native same-row record: both of its two pair scores reduce to \(j\) modulo q.

The q-native A01 score coordinate \(C\) is precisely this common binary pair-score residue. Thus (1) follows.

Distinct strip leaves correspond to distinct columns by the frozen single-pair-per-cell construction, so
\[
j\mapsto R_j
\]
is injective.

---

## 2. Fixed tau is a matching

Take two selected columns \(j,k\).

By (1),
\[
\tau_{jk}
=
C(R_k)-C(R_j)
=
k-j.
\]

Fix \(\tau\ne0\). Then
\[
k=j+\tau
\]
is uniquely determined by \(j\), and conversely
\[
j=k-\tau
\]
is uniquely determined by \(k\).

Hence the directed graph of strip pairs with one fixed \(\tau\) has
\[
\boxed{\Delta_{\rm out},\Delta_{\rm in}\le1.}
\tag{8}
\]

Deleting native axes, root conflicts, cross-code failures or any other support condition only thins this matching.

Let
\[
N_{\tau,H}
=
\#\{(j,k)\in\mathcal P:
(\tau_{jk},H_{jk})=(\tau,H)\}.
\]
Then
\[
\sum_HN_{\tau,H}
\le m
\tag{9}
\]
for every \(\tau\).

More strongly,
\[
N_{\tau,H}\le m
\]
and
\[
\sum_HN_{\tau,H}^2
\le
\left(\sum_HN_{\tau,H}\right)^2
\le
m\sum_HN_{\tau,H},
\tag{10}
\]
because the last sum is at most \(m\).

Summing \(\tau\),
\[
\boxed{
\sum_{\tau,H}N_{\tau,H}^2
\le
m
\sum_{\tau,H}N_{\tau,H}
=
mT.
}
\tag{11}
\]

This proves (3).

---

## 3. Unweighted joint Parseval

The exact previous identity is
\[
V_{\rm np}
=
\sum_{\tau,H,c}N_{\tau,H,c}^2
-
\frac1{q-1}
\sum_{\tau,H}N_{\tau,H}^2.
\tag{12}
\]

Since \(N_{\tau,H,c}\) are literal nonnegative integer counts,
\[
\sum_{\tau,H,c}N_{\tau,H,c}^2
\ge
\sum_{\tau,H,c}N_{\tau,H,c}
=
T.
\tag{13}
\]

Insert (11):
\[
V_{\rm np}
\ge
T-\frac{mT}{q-1}
=
\boxed{
T\left(1-\frac m{q-1}\right).
}
\tag{14}
\]

This replaces the earlier bound
\[
T-T^2/(q-1).
\]

The gain is exactly one factor of strip length.

---

## 4. Root privacy pays the remaining ratio

The canonical heavy-strip color class is globally root-private: its distinct leaves use disjoint four-root sets.

The physical root set has \(n\) elements. Therefore
\[
\boxed{4m\le n.}
\tag{15}
\]

The transverse native prime \(q\) is selected from a prescribable positive-density root-scale bank inside \([n,4n]\). Hence
\[
\boxed{q\ge n.}
\tag{16}
\]

Combining,
\[
\frac m{q-1}
\le
\frac{n/4}{n-1}
=
\frac14+o(1).
\tag{17}
\]

Thus (14) gives (5).

There is no longer a density branch at
\[
m\sim q^{1/2}.
\]

Even a maximal root-private strip has a constant-fraction nonprincipal joint spectral mass at the original pair-count scale.

---

## 5. Weighted translation-matching bound

Let each leaf carry an arbitrary nonnegative weight \(w_j\), and give an allowed ordered pair
\[
(j,k)
\]
the product weight
\[
a_{jk}=w_jw_k.
\]

For a joint cell define
\[
M_{\tau,H,c}
=
\sum_{\substack{(j,k)\in\mathcal P\\
(\tau,H,c)}}w_jw_k,
\qquad
M_{\tau,H}
=
\sum_cM_{\tau,H,c}.
\]

The same normalized joint transform gives
\[
V_{\rm np}
=
\sum_{\tau,H,c}M_{\tau,H,c}^2
-
\frac1{q-1}\sum_{\tau,H}M_{\tau,H}^2.
\tag{18}
\]

Because cells partition the pair atoms and all coefficients are nonnegative,
\[
\sum_{\tau,H,c}M_{\tau,H,c}^2
\ge
\sum_{(j,k)\in\mathcal P}w_j^2w_k^2
=
Q.
\tag{19}
\]

For fixed \(\tau\), put
\[
P_\tau
=
\sum_{\substack{(j,k)\in\mathcal P\\k-j=\tau}}w_jw_k.
\]
Since \(k=j+\tau\) is a matching,
Cauchy gives
\[
P_\tau
\le
\left(
\sum_{j:(j,j+\tau)\in\mathcal P}w_j^2
\right)^{1/2}
\left(
\sum_{j:(j,j+\tau)\in\mathcal P}w_{j+\tau}^2
\right)^{1/2}
\le
W_2.
\tag{20}
\]

Also
\[
\sum_HM_{\tau,H}^2
\le
\left(\sum_HM_{\tau,H}\right)^2
=
P_\tau^2.
\]
Therefore
\[
\begin{aligned}
\sum_{\tau,H}M_{\tau,H}^2
&\le
\sum_\tau P_\tau^2\\
&\le
(\max_\tau P_\tau)\sum_\tau P_\tau\\
&\le
W_2P.
\end{aligned}
\tag{21}
\]

Combining (18)--(21) proves (6).

This is strictly stronger than the previous effective-support error
\[
P^2/(q-1).
\]

---

## 6. Narrow row-weight refinement

On a reciprocal-row block refine the leaf weights into a fixed narrow multiplicative band
\[
w\le w_j\le(1+\varepsilon)w.
\tag{22}
\]

A fixed \(\varepsilon>0\) costs only \(O_\varepsilon(\log n)=n^{o(1)}\) bins, so one may keep a subpower-equivalent supplier.

Assume, as in the live branch after the axis cleanup,
\[
T=|\mathcal P|\gg m^2.
\]

Then
\[
Q
=
\sum_{(j,k)\in\mathcal P}w_j^2w_k^2
\ge
Tw^4.
\tag{23}
\]

Moreover
\[
P
\le
T(1+\varepsilon)^2w^2
\tag{24}
\]
and
\[
W_2
\le
m(1+\varepsilon)^2w^2.
\tag{25}
\]

Hence
\[
\frac{W_2P}{(q-1)Q}
\le
\boxed{
\frac{(1+\varepsilon)^4m}{q-1}.
}
\tag{26}
\]

Using (17), choose any fixed sufficiently small \(\varepsilon\); for example \((1+\varepsilon)^4<2\). Then the right side is \(<1/2+o(1)\), and
\[
\boxed{V_{\rm np}\gg Q.}
\tag{27}
\]

Thus the weighted pair-\(\ell^2\) lower also survives uniformly over the full root-private strip range after harmless narrow row refinement.

---

## 7. Consequence for the frontier

The previous dichotomy

- sub-square-root strips: joint signed lower;
- super-square-root strips: positive concentration branch

is obsolete on the canonical root-private CRT source.

Every surviving heavy strip now supplies the genuine joint nonprincipal
\[
(\gamma,\chi,\xi_H)
\]
second-moment lower at constant fraction of its literal pair count, and after narrow reciprocal-row refinement at constant fraction of its true pair-\(\ell^2\) mass.

Therefore the only remaining obstruction is **strictness above the physical-pair critical line**:

- pair-l2 lower remains \(Q\);
- bounded relative-H/native codegree remains compatible with \(Q\);
- pair-l2 to centerwise two-port amplification still has the sharp \(K\)-gap.

The next theorem must attack complete-book synchronization / pair-atom TT* strictness. No density exception remains to route separately.

No global STATUS.md / HANDOFF.md edit is made.
