# B07 checkpoint 11 — edge-disjoint cycles give near-full weighted external reuse

**Status: PROVED strengthening of checkpoint 09.** The vertex-disjoint extraction is unnecessary for the weighted externality claim. Edge-disjoint native cycles plus the existing rooted-record incidence bound already give almost the full cycle count of external three-edge predictions. No maximum-degree bound for the cloned graph is used.

## 0. Source pins

- Native layer/path checkpoint: `auxiliary/B07/checkpoints/many-exact-layers-and-external-turn-reuse.md`, blob `ae8e505d833dd837ccaf9047b687cedd34cc7b05`.
- Native oriented path decoder: `notes/support-oriented-midpoint-path-code.md`, blob `bb163e506970d97ab7316d425bcce661627fdb76`.
- Prescribed turn-modulus cycle packing: `notes/support-native-prescribed-turn-modulus.md`, blob `14bded3bd3deab89bde57086443f4381e019337a`.

## 1. The cycle-root incidence lemma

Fix one exact native cell ((p_0,t,T,\eta)) and one prescribed modulus m. Let (mathcal C) be the edge-disjoint physical cycle family supplied by the native clone-graph construction. The current checkpoint gives
\[
|mathcal C|\ge n^{1+\gamma_1-o(1)},
\]
and every cycle has fixed length (2k=O(1)), is simple on physical roots, and carries the same exact native selectors.

The same checkpoint proves that every fixed physical root (z) belongs to at most
\[
R_n\le n^{1+o(1)}
\]
native records in this cell. This is true in both roles:
- as a graph vertex, base-graph simplicity gives at most n incident records;
- as a companion, expose one of at most n graph vertices in its fixed role, then the exact record equation leaves a prescribed nonzero binary cubic difference, with (M^{o(1)}) completions.

Because the cycles are edge-disjoint, a fixed root (z) can occur in at most (R_n) packed cycles: each cycle containing z uses at least one distinct native record containing z.

Choose one consecutive three-edge path (Q_C) from each cycle (C). Each (Q_C) has ten distinct physical roots, two exact turn increments (D_1,D_2), and
\[
m\mid D_1D_2,\qquad p_0\nmid D_1D_2.
\]
The traversal signs are (+t,-t,+t); the two-increment decoder gives (M^{o(1)}) paths for any fixed exact pair ((D_1,D_2)).

## 2. Near-full externality for every eight-root object

Let B be any eight-root object on the same exact level t, with arbitrary physical roots from the original input. A path (Q_C) can meet B only if its cycle C contains one of the eight roots. By the rooted incidence lemma, at most (8R_nle n^{1+o(1)}) cycles are excluded. Therefore
\[
\boxed{
\#\{C\in\mathcal C:V(Q_C)\cap V(B)=\varnothing\}
\ge |\mathcal C|-8R_n
\gg n^{1+\gamma_1-o(1)}.
}
\tag{1}
\]
Since (gamma_1>0), the root-overlap loss is a power smaller than the cycle family. This is almost every cycle, not merely a vertex-disjoint subfamily of size (n^{\gamma_1-o(1)}).

For arbitrary nonnegative weights (w_B), summing (1) gives
\[
\boxed{
\sum_{B\in\mathcal B_t}w_B
\#\{C\in\mathcal C:V(Q_C)\cap V(B)=\varnothing\}
\ge (|\mathcal C|-8R_n)\sum_{B\in\mathcal B_t}w_B
\gg n^{1+\gamma_1-o(1)}\sum_Bw_B.
}
\tag{2}
\]
No assumption that B belongs to the native carrier is needed. This is a weighted external three-edge prediction on the same exact layer.

The two-increment decoder also implies that the family of external paths in (1) realizes at least (n^{1+\gamma_1-o(1)}) distinct ordered increment pairs ((D_1,D_2)): a pair has only (M^{o(1)}) physical path lifts, and deleting the at most (8R_n) intersecting cycles removes only (n^{1+o(1)}) paths.

## 3. Independent small-prime filter survives

For a fixed native cell and m, the prior divisor-incidence average says all but (O(n^\eta)) primes (p_s) in the independent bank have at most (n^{-\eta}|mathcal C|) bad cycles. For any such p_s, at least ((1-n^{-\eta})|mathcal C|) cycles remain before the B-externality deletion. Subtracting (8R_n=n^{1+o(1)}) still leaves
\[
\gg n^{1+\gamma_1-o(1)}
\]
external paths, each with both turn increments p_s-units as well as p_0-units and m-divisibility.

This does **not** certify a particular p_s dividing the fixed t; the hot-divisor caveat from checkpoint 10 is unchanged.

## 4. Why this is stronger and what it does not do

The old proof first selected (n^{\gamma_1-o(1)}) vertex-disjoint cycles, then used the bound (|Q|-8). That selection is valid but discards almost all cycles. The improved count instead uses:
1. (n^{1+\gamma_1-o(1)}) edge-disjoint cycles;
2. at most (n^{1+o(1)}) cycles through any fixed physical root;
3. only eight roots to avoid for each B.

The resulting external family is larger by a factor (n^{1-o(1)}). It does not require, and does not claim, that the selected paths are mutually vertex-disjoint.

The exact-level overlap with the smaller-p curved-score packet and the hot-divisor case remain open. The result is a stronger conditional transfer on every native layer, not a closure of the unrestricted scalar eighth.
