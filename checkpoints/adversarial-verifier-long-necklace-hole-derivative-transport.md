# Adversarial verifier — exact hole-derivative transport across consecutive private turns

**Status:** new exact survivor. It sharpens the long-necklace frontier and also explains why the local Singer hollow-turn countermodel does not extend to an endpoint-private long cycle.

Retain one genuine private \(2\ell\)-necklace, \(\ell\ge3\), with the notation
\[
c_i=t-X_i+Y_i,
\qquad
H_i=X_{i+1}-X_i,
\qquad
G_i=Y_i-Y_{i-1}.
\]

The already-proved hollow-turn condition is
\[
c_i,\ c_i-H_i,\ c_i-G_i\in V,
\qquad
c_i-H_i-G_i\notin V.
\]

Define the actual missing-corner value
\[
\boxed{
\eta_i:=c_i-H_i-G_i
=
t-X_{i+1}+Y_{i-1}.
}
\tag{1}
\]

Thus
\[
\eta_i\notin V,
\qquad
\eta_i\ne0
\]
on the prepared full-support long branch when zero was excluded from the off-cycle grid.

The center transport is
\[
c_{i+1}=c_i-H_i+G_{i+1}.
\tag{2}
\]

## 1. Exact derivative identity

From
\[
c_i=H_i+G_i+\eta_i
\]
and (2),
\[
c_{i+1}
=
G_i+G_{i+1}+\eta_i.
\]
But also
\[
c_{i+1}
=
H_{i+1}+G_{i+1}+\eta_{i+1}.
\]
Therefore
\[
\boxed{
H_{i+1}-G_i
=
\eta_i-\eta_{i+1}.
}
\tag{3}
\]

Equivalently,
\[
\boxed{
G_i
=
H_{i+1}-(\eta_i-\eta_{i+1}).
}
\tag{4}
\]

So the second-shore secant stream is not independent of the first shore:
it is an exact discrete derivative perturbation of the shifted first-shore
stream by the missing-hole word.

Cyclically,
\[
\sum_i(\eta_i-\eta_{i+1})=0,
\]
consistent with
\[
\sum_iH_i=\sum_iG_i=0.
\]

No modular reduction, prime choice or synthetic root is used.

## 2. Shared represented bridge mark

The represented cross edge between the two adjacent turns has the two equal descriptions
\[
\boxed{
L_i
:=
c_i-H_i
=
c_{i+1}-G_{i+1}.
}
\tag{5}
\]

In hole coordinates,
\[
\boxed{
L_i
=
G_i+\eta_i
=
H_{i+1}+\eta_{i+1}
\in V.
}
\tag{6}
\]

Thus every consecutive pair of missing holes has a common represented translate:
\[
\eta_i+G_i
=
\eta_{i+1}+H_{i+1}.
\]

This is stronger than viewing the hollow corners independently.

## 3. A compressed hole-derivative fibre is cheap

Put
\[
\delta_i:=\eta_i-\eta_{i+1}.
\]
Then (4) gives
\[
G_i=H_{i+1}-\delta_i.
\tag{7}
\]

Fix:

1. the actual first-shore root roster
   \[
   (a_0,\ldots,a_{\ell-1}),
   \]
   hence all exact \(H_i=P(a_{i+1})-P(a_i)\);
2. one initial second-shore root \(b_0\);
3. the exact derivative word
   \[
   (\delta_0,\ldots,\delta_{\ell-1}).
   \]

Equation (7) fixes every exact second-shore score increment \(G_i\).
Starting from \(Y_0=P(b_0)\), the recurrence
\[
Y_i=Y_{i-1}+G_i
\]
fixes every later score \(Y_i\).

Since \(P(x)=y\) has \(O_P(1)\) integer solutions for every fixed \(y\),
the whole second-shore root roster has only
\[
\boxed{O_{P,\ell}(1)}
\]
lifts after \(b_0\) is fixed, before imposing membership, distinctness and
all private-witness conditions. Those checks only decrease the fibre.

Consequently, if every \(\delta_i\) is known only to lie in a menu
\[
\mathcal D,\qquad |\mathcal D|=K,
\]
then for one fixed first-shore roster the number of possible second-shore
root rosters is at most
\[
\boxed{
O_{P,\ell}(nK^\ell).
}
\tag{8}
\]

This is a genuine conditional compression theorem.

It does not yet count the full normalized necklace code, because the scalar
level / initial center and the private witness streams still have to be
retained. Its use is as an inverse:

> an unresolved long branch cannot simultaneously have a genuinely short
> hole-derivative menu and unrestricted second-shore roster freedom.

## 4. Why the local Singer hollow countermodel stops here

In a Singer perfect-difference model,
\[
V=G\setminus\{0\}.
\]
Hence the only missing corner is
\[
\eta_i=0.
\]

If one attempts to concatenate the local Singer hollow turns while preserving
the exact center transport, (3) forces
\[
\boxed{
G_i=H_{i+1}
}
\tag{9}
\]
at every turn.

But a Singer difference set has a unique ordered representation of every
nonzero difference. Therefore the ordered root pair representing \(G_i\)
is exactly the ordered root pair representing \(H_{i+1}\).

That identifies the second-shore anchor secant at turn \(i\) with the
next first-shore anchor secant, contradicting the endpoint-private two-roster
condition of the genuine long branch.

Thus the Singer construction proves only:

\[
\text{one-turn hollow incidence may be dense}.
\]

It does **not** prove that the full consecutive endpoint-private necklace
operator can be dense.

This is an important boundary on the countermodel.

## 5. Updated long-branch target

The exact state worth retaining is now
\[
\boxed{
(H_i,G_i,\eta_i,\eta_{i+1},L_i)
}
\]
with
\[
H_{i+1}-G_i=\eta_i-\eta_{i+1},
\qquad
L_i=G_i+\eta_i=H_{i+1}+\eta_{i+1}\in V,
\]
and
\[
\eta_i,\eta_{i+1}\notin V.
\]

A useful next theorem can attack one of two complementary regimes.

### Compressed hole derivative

If the \(\delta_i\)'s occupy a short exact menu, use (8) to collapse the
second-shore roster and then combine with the rooted-book/private-witness
fibres.

### Broad hole derivative

If the \(\delta_i\)'s are broad, exploit the many exact translations
\[
H_{i+1}-G_i=\delta_i
\]
between two genuine cubic secant streams together with the fact that both
endpoints \(\eta_i,\eta_{i+1}\) lie outside the full difference support.

This is a real dichotomy that the local two-book formulation alone does not
show.

No scalar-eighth closure is claimed.


---

## 6. Target-scale theorem for a compressed exact hole-derivative menu

The normalized code is
\[
(z;h_1,\ldots,h_{\ell-1};g_1,\ldots,g_{\ell-1}),
\qquad
h_0=g_0=0.
\]

Recall
\[
H_i=h_{i+1}-h_i,
\qquad
G_i=g_i-g_{i-1},
\]
with cyclic indices, and
\[
G_i=H_{i+1}-\delta_i,
\qquad
\delta_i:=\eta_i-\eta_{i+1}.
\tag{10}
\]

Fix one exact integer menu
\[
\mathcal D,
\qquad
|\mathcal D|=K,
\]
and count only private codes in the hard dyad for which
\[
\delta_i\in\mathcal D
\qquad
\text{for every }i.
\]

### Encoding

Choose the canonical first-shore actual root roster
\[
(a_0,\ldots,a_{\ell-1}).
\]
This fixes every \(h_i\) and \(H_i\).

Choose the first represented cycle mark
\[
z=d_0.
\]
By endpoint privacy,
\[
z\in\mathcal B(a_1,a_0).
\tag{11}
\]

Finally choose the derivative word
\[
(\delta_0,\ldots,\delta_{\ell-1})
\in\mathcal D^\ell.
\]

Equation (10) fixes all \(G_i\). Since \(g_0=0\), the recurrence
\[
g_i=g_{i-1}+G_i
\]
fixes every \(g_i\).

Therefore
\[
\boxed{
\text{X-root roster}
+
z
+
\text{hole-derivative word}
\Longrightarrow
\text{the entire normalized code}.
}
\tag{12}
\]

Invalid derivative words, noncyclic words and words with no genuine
second-shore lift are simply discarded. Thus using all \(K^\ell\) words is
a valid upper bound.

### Sum over the first rooted book

The rooted-book trace note proves
\[
B_{a',a}
\le
R_{P(a')-P(a)}
\]
and
\[
\sum_{a\ne b}
R_{P(a)-P(b)}
\le
M^{o(1)}n^4.
\tag{13}
\]

Hence
\[
\begin{aligned}
\mathcal I_{\ell,\mathcal D}^{\rm priv}(U)
&\le
K^\ell
\sum_{a_0,\ldots,a_{\ell-1}}
B_{a_1,a_0}\\
&=
K^\ell n^{\ell-2}
\sum_{a_0,a_1}B_{a_1,a_0}\\
&\le
\boxed{
M^{o(1)}K^\ell n^{\ell+2}.
}
\tag{14}
\end{aligned}
\]

This bound counts distinct normalized codes across **all scalar values in the
dyad**, exactly as \(\mathcal I_\ell(U)\) does. The scalar level is not
silently fixed: once a code and one genuine base lift are given, the original
induced-necklace recovery determines \(t\).

## 7. Exact menu threshold for the target budget

The required private-necklace target is
\[
\mathcal I_\ell(U)
\ll
M^{o(1)}
n^3(U/n)^{2\ell-2}.
\tag{15}
\]

The compressed derivative sector (14) is therefore completely paid whenever
\[
K^\ell n^{\ell+2}
\le
n^3(U/n)^{2\ell-2},
\]
that is
\[
\boxed{
K
\le
U^{\,2-2/\ell}\,
n^{\,3/\ell-3}.
}
\tag{16}
\]

At the critical high dyad
\[
U\asymp n^2,
\]
this becomes the especially clean threshold
\[
\boxed{
K\le n^{1-1/\ell}.
}
\tag{17}
\]

Examples:

- \(\ell=3\): \(K\le n^{2/3}\);
- \(\ell=4\): \(K\le n^{3/4}\);
- large fixed \(\ell\): \(K\le n^{1-o(1)}\).

Thus the unresolved long branch may now be assumed to have a genuinely broad
exact hole-derivative word beyond (16).

This is stronger than merely saying the hole values themselves are broad:
the invariant object is their **cyclic derivative**, which is exactly what
couples the two physical shore secant streams.

## 8. Updated dichotomy

For every fixed long length \(2\ell\), the private branch splits into:

1. **compressed derivative:** all \(\delta_i\) lie in an exact menu of size
   at most (16); this sector is target-scale by (14);
2. **broad derivative:** the code mass necessarily uses a larger exact menu
   of values
   \[
   \delta=H_{i+1}-G_i
   \]
   formed from two genuine cubic secants while both adjacent hole values are
   outside the full difference support.

The second branch is the correct next arithmetic inverse target.

No signed character, extra prime or synthetic root has been introduced.
