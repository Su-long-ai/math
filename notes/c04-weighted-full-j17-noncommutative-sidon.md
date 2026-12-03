# C04 checkpoint 55 — weighted noncommutative Sidon partition of the full J17 return group

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED weighted full-jet collision theorem on the hard-level common-boundary theta. Scalar eighth remains OPEN at operator placement / branches that forget the full return jet.

The existing higher-return route first chooses a common first differing Laurent
order \(m\), then extracts a Sidon set in the scalar coefficient \(c_m\).
C01 has already proved the weighted moment **after** that fixed-order
extraction, but the preceding weighted prefix-tree step remained open.

For deterministic collision/codegree purposes the prefix step is unnecessary.

At a good first prime \(p>17\), the full truncated Laurent jet
\[
J_{17}(F)
=
(c_2(F),\ldots,c_{17}(F))
\]
is an element of the finite group
\[
\mathcal G_{17}
=
\left\{
W+\sum_{r=2}^{17}c_rW^{-r}
\pmod{W^{-18}}
\right\}
\]
under composition.

The underlying set has
\[
|\mathcal G_{17}|=p^{16},
\]
hence odd order.  Therefore the squaring map is bijective.

This checkpoint proves:

> Every \(N\)-element subset of \(\mathcal G_{17}\) can be partitioned into
> \(O(N^{2/3})\) subsets on which all nonidentity directed quotients
> \(g_i^{-1}g_j\) are pairwise distinct.

Combining this with C08's fixed-source full-\(J_{17}\) physical fibre
\(M^{o(1)}\) gives an **arbitrary-weight** physical consequence.

If a common-boundary theta has total arm \(\ell^2\)-mass
\[
W=\sum_{\mathcal P}\omega_{\mathcal P},
\qquad \omega_{\mathcal P}\ge0,
\]
and contains \(L\) arms, then one may retain a physical subtheta carrying
\[
\boxed{
W_{\rm Sid}
\ge
L^{-2/3}M^{-o(1)}W
}
\tag{1}
\]
for which all nontrivial full relative jets
\[
J_{17}(\mathcal P_i)^{-1}J_{17}(\mathcal P_j)
\]
are distinct.

For arbitrary complex coefficients \(w_i\) on this subtheta,
\[
\boxed{
\sum_{R\ne e}
\left|
\sum_{\substack{i\ne j\\
J_i^{-1}J_j=R}}
\overline{w_i}w_j
\right|^2
=
\sum_{i\ne j}|w_i|^2|w_j|^2
\le
\left(\sum_i|w_i|^2\right)^2.
}
\tag{2}
\]

Thus the **full physical return-jet collision energy is exactly diagonal**
after an explicit weighted \(L^{2/3}\) partition loss.

No Fourier projector in any higher Laurent coefficient is introduced.

---

## 1. The truncated Laurent jets form a finite odd-order group

Work over \(\mathbf F_p\), \(p>17\).

Let
\[
\mathcal G_{17}
=
\left\{
F(W)
=
W+\sum_{r=2}^{17}c_rW^{-r}
\right\}
\]
with equality understood modulo \(O(W^{-18})\).

Composition followed by truncation is associative and preserves the form
\[
W+O(W^{-2}).
\]
Formal inversion recursively determines a unique inverse with the same form.
Hence \(\mathcal G_{17}\) is a group.

Every coefficient vector
\[
(c_2,\ldots,c_{17})\in\mathbf F_p^{16}
\]
occurs exactly once, so
\[
\boxed{
|\mathcal G_{17}|=p^{16}.
}
\tag{3}
\]

In particular the group has odd order.

Let \(E\) be its exponent.  Then \(E\) is odd. Choose \(r\) with
\[
2r\equiv1\pmod E.
\]
For every \(g\in\mathcal G_{17}\),
\[
(g^2)^r=g^{2r}=g.
\]
Therefore
\[
\boxed{
g\mapsto g^2
\text{ is a bijection on }\mathcal G_{17}.
}
\tag{4}
\]

So every element has a unique square root.

---

## 2. A twisted square equation has a unique solution

The only new point relative to the usual abelian Sidon greedy argument is
the collision where the new element occurs on opposite sides.

Fix
\[
a,b\in\mathcal G_{17}
\]
and consider
\[
\boxed{
xax=b.
}
\tag{5}
\]

Let \(s\) be the unique square root of \(a\):
\[
s^2=a.
\]
Put
\[
y=sxs.
\]
Then
\[
y^2
=
sxs\,sxs
=
sxax s
=
sbs.
\]
By (4), \(sbs\) has a unique square root \(y\). Hence
\[
x=s^{-1}ys^{-1}
\]
is uniquely determined.

Thus
\[
\boxed{
xax=b
\text{ has exactly one solution in }\mathcal G_{17}.
}
\tag{6}
\]

Existence is automatic from the construction, and uniqueness follows from
the unique square root.

---

## 3. Greedy directed-Sidon extraction in a noncommutative group

Call
\[
S=\{g_1,\ldots,g_k\}\subset\mathcal G_{17}
\]
**directed-Sidon** if
\[
g_i^{-1}g_j=g_r^{-1}g_s\ne e
\]
implies
\[
(i,j)=(r,s).
\tag{7}
\]

Suppose \(S\) is already directed-Sidon and we want to add
\[
x\notin S.
\]

A new quotient collision must involve \(x\).

### 3.1 New quotient versus an old quotient

For
\[
x^{-1}g_i=g_j^{-1}g_\ell,
\]
the old triple \((i,j,\ell)\) determines
\[
x
=
g_i(g_j^{-1}g_\ell)^{-1}
\]
uniquely.

Likewise
\[
g_i^{-1}x=g_j^{-1}g_\ell
\]
determines
\[
x=g_ig_j^{-1}g_\ell.
\]

These two types forbid at most
\[
2k^3
\]
values.

### 3.2 Two new quotients with \(x\) on opposite sides

For
\[
x^{-1}g_i=g_j^{-1}x,
\]
we get
\[
xg_j^{-1}x=g_i.
\tag{8}
\]
By (6), each ordered pair \((i,j)\) forbids at most one \(x\).

The reversed form
\[
g_i^{-1}x=x^{-1}g_j
\]
is the same twisted-square equation with the roles interchanged.

Together these contribute at most
\[
2k^2
\]
forbidden values.

Collisions with \(x\) on the same side cancel \(x\) and are automatically
trivial.  The already selected \(k\) elements are also forbidden.

Hence at stage \(k\),
\[
\boxed{
\#\{\text{forbidden }x\}
\le
2k^3+2k^2+k.
}
\tag{9}
\]

Therefore every \(N\)-element subset \(A\subset\mathcal G_{17}\) contains a
directed-Sidon subset of size
\[
\boxed{
|S|\ge cN^{1/3}
}
\tag{10}
\]
for an absolute \(c>0\).

No commutativity is used.

---

## 4. Partition into \(O(N^{2/3})\) directed-Sidon blocks

Repeatedly apply (10) to the remaining elements.

If \(R\) elements remain, remove a block of size at least
\[
cR^{1/3}.
\]
The number of stages is bounded by
\[
O\!\left(
\int_0^N R^{-1/3}\,dR
\right)
=
O(N^{2/3}).
\]

Thus
\[
\boxed{
A
=
\bigsqcup_{\nu=1}^{J}S_\nu,
\qquad
J\ll N^{2/3},
}
\tag{11}
\]
with every \(S_\nu\) directed-Sidon in the full relative-jet group.

---

## 5. Restore physical arms and arbitrary reciprocal-row weights

Now return to the hard-level common-boundary theta.

C08's full-jet decoder gives, at the common fixed source graph root,
\[
\boxed{
J_{17}(F)
\Longrightarrow
M^{o(1)}
\text{ physical arms}.
}
\tag{12}
\]

Let
\[
\Delta_{\rm jet}=M^{o(1)}
\]
be this fibre bound.

Give every physical arm \(\mathcal P\) an arbitrary nonnegative mass
\[
\omega_{\mathcal P}.
\]
This may be
\[
|w_{\mathcal P}|^2
\]
with the original reciprocal-row factors, exact-lift amplitudes, finite
orientation factors and already-retained Hilbert decorations included.

For every realized jet value \(g\), select one arm
\[
\mathcal P_g
\]
of maximal mass inside that jet cell.

Because a cell contains at most \(\Delta_{\rm jet}\) arms,
\[
\omega_{\mathcal P_g}
\ge
\Delta_{\rm jet}^{-1}
\sum_{\mathcal P:J_{17}(\mathcal P)=g}
\omega_{\mathcal P}.
\]
Summing over jet cells gives
\[
\boxed{
\sum_g\omega_{\mathcal P_g}
\ge
M^{-o(1)}
W,
\qquad
W=\sum_{\mathcal P}\omega_{\mathcal P}.
}
\tag{13}
\]

Let \(N\) be the number of realized jet cells. Clearly
\[
N\le L,
\]
where \(L\) is the number of theta arms.

Partition the selected jet values using (11).  By weighted pigeonhole, one
directed-Sidon block \(S\) satisfies
\[
\sum_{g\in S}\omega_{\mathcal P_g}
\ge
cN^{-2/3}
\sum_g\omega_{\mathcal P_g}.
\]
Using \(N\le L\) and (13),
\[
\boxed{
W_{\rm Sid}
\ge
L^{-2/3}M^{-o(1)}W.
}
\tag{14}
\]

This proves (1).

No equal-weight or dyadic hypothesis is needed.

---

## 6. Full relative-return collision energy is diagonal

Write
\[
J_i=J_{17}(\mathcal P_i)\in S.
\]
By directed-Sidon,
\[
J_i^{-1}J_j=J_k^{-1}J_\ell\ne e
\]
implies
\[
(i,j)=(k,\ell).
\tag{15}
\]

For arbitrary complex coefficients \(w_i\), define
\[
R(U)
=
\sum_{\substack{i\ne j\\J_i^{-1}J_j=U}}
\overline{w_i}w_j.
\]

Every nonidentity \(U\) has at most one ordered representation, so
\[
\begin{aligned}
\sum_{U\ne e}|R(U)|^2
&=
\sum_{i\ne j}|w_i|^2|w_j|^2\\
&=
\left(\sum_i|w_i|^2\right)^2
-
\sum_i|w_i|^4.
\end{aligned}
\]
Hence
\[
\boxed{
\sum_{U\ne e}|R(U)|^2
\le
\left(\sum_i|w_i|^2\right)^2.
}
\tag{16}
\]

This is an exact weighted noncommutative return-energy identity.

It is the full-jet analogue of C01's scalar fixed-order return-Sidon theorem,
but it requires neither a common first differing order nor an additive
Fourier transform.

---

## 7. Improvement over the weighted fixed-order prefix route

The previous route had two separate losses:

1. choose a fixed first differing order among 16 jet coordinates;
2. extract a scalar Sidon subset inside that coefficient.

For equal weights its cardinality scale was
\[
L^{1/48},
\]
equivalently a mass fraction
\[
L^{-47/48}.
\]

The full-group partition instead retains
\[
\boxed{
L^{-2/3}M^{-o(1)}
}
\tag{17}
\]
of arbitrary \(\ell^2\) mass.

More importantly, it removes the unresolved weighted prefix-tree
intermediate step entirely.

The price is conceptual rather than quantitative: the retained colour is the
**full truncated relative jet**, not one scalar Laurent coefficient.

---

## 8. What this theorem closes

It closes every later collision problem whose off-diagonal equality already
retains the full physical truncated return:
\[
J_{17}(F_i^{-1}F_j)
=
J_{17}(F_k^{-1}F_\ell).
\]

On the selected block such an equality is diagonal.

It also gives a deterministic conflict family of polynomial weighted mass
with pairwise distinct nonidentity full relative returns.

In particular exact identity returns between two distinct retained arms are
impossible already because their full jets are distinct.

---

## 9. What it does not close

This theorem introduces **no new projector**.

There is no claim of a \(p^{-1}\) saving from Fourier analysis on
\(\mathcal G_{17}\), and no claim that the original scalar trace preserves
the full \(J_{17}\) return coordinate before positivity.

If the scalar/operator route forgets the full return jet and only retains,
say,

- the first B04 voltage;
- one native multiplicative character;
- one quotient phase;

then (16) cannot be inserted by relabelling.

So the remaining obstruction is now exactly operator order / information
loss:

\[
\boxed{
\text{does the current common-boundary trace test equality of the physical
full return jet before its final positive collapse?}
}
\]

If yes, checkpoint 55 pays its weighted off-diagonal collision energy.

If not, the first forgotten jet coordinate is the exact missing interface.

---

## 10. Successor

Audit the common-boundary four-arm trace in the current hard-level scalar
carrier and mark, in order, which of
\[
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
\]
survive as genuine physical selectors before positivity.

Do not introduce a Fourier transform in a forgotten coordinate.

The first coordinate lost by the actual trace is now the unique operator
placement target; all later full-jet collision combinatorics are paid by
(16).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
