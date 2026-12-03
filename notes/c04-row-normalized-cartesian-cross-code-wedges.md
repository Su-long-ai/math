# C04 checkpoint 12 — row-normalized Cartesian gluing forces cross-code wedges

**Status.** PROVED weight-preserving transport lemma in one genuine fixed-\((p,t)\) endpoint-disjoint cell.  
This is a new bridge from the row-normalized A01/A05 mass to a multi-edge C02 carrier. It preserves the original reciprocal row factors exactly. It does **not** yet turn the Cartesian wedge into an A05 physical-root path; that role-switching step is the next interface.

## 1. Fixed cell and original weights

Fix one good first prime \(p\) and one exact nonzero level \(t\).  
For a score row \(g\), let

\[
\mathcal R_g(t)
\]

be the retained four-distinct records in row \(g\) at level \(t\), and write

\[
C_g(t)=|\mathcal R_g(t)|.
\]

Let \(N_g\) be the genuine A01 row population. The integrated row bound is

\[
\boxed{
C_g(t)\le D\,N_g,
\qquad
D=M^{o(1)}.
}
\tag{1}
\]

Also

\[
\boxed{
\sum_g N_g=n^2
}
\tag{2}
\]

for the ordered chord-row partition.

For \(g\ne h\), let \(A_{g,h}\) be the number of **ordered endpoint-disjoint**
pairs

\[
(r,s)\in\mathcal R_g(t)\times\mathcal R_h(t).
\]

Define the original normalized row-pair mass

\[
Q_{g,h}
=
\frac{A_{g,h}}{N_gN_h},
\tag{3}
\]

and the total ordered endpoint-disjoint mass

\[
\boxed{
S=\sum_{g\ne h}Q_{g,h}.
}
\tag{4}
\]

No row population is replaced by a crossed-row population.

## 2. Cartesian neighbour load through one physical record

For one physical center record

\[
r\in\mathcal R_g(t),
\]

define its reciprocal-row neighbour load

\[
L(r)
=
\sum_{h\ne g}
\sum_{\substack{s\in\mathcal R_h(t)\\
s\cap r=\varnothing}}
\frac1{N_h}.
\tag{5}
\]

The normalized row degree is

\[
d_g
=
\sum_{h\ne g}Q_{g,h}.
\tag{6}
\]

By definition,

\[
\sum_{r\in\mathcal R_g(t)}L(r)
=
N_gd_g.
\tag{7}
\]

Use Cauchy and (1):

\[
\begin{aligned}
\sum_{r\in\mathcal R_g(t)}L(r)^2
&\ge
\frac{(N_gd_g)^2}{C_g(t)}\\
&\ge
\frac{N_gd_g^2}{D}.
\end{aligned}
\tag{8}
\]

Therefore the genuine weighted two-step Cartesian mass through row \(g\),

\[
\mathcal P_g
=
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}L(r)^2,
\tag{9}
\]

satisfies

\[
\boxed{
\mathcal P_g
\ge
\frac{d_g^2}{D\,N_g}.
}
\tag{10}
\]

A monomial in (9) is an actual ordered wedge

\[
s\;-\;r\;-\;u
\]

of same-\(t\) records with \(s\cap r=u\cap r=\varnothing\), and its weight is exactly

\[
\boxed{
\frac1{N_g^2N_{h(s)}N_{h(u)}}.
}
\tag{11}
\]

Thus the original reciprocal row normalization is not discarded; it is simply multiplied along the two genuine atom edges.

## 3. Global scale-free lower bound

Sum (10) over \(g\). Weighted Cauchy with weights \(N_g\) gives

\[
\sum_g\frac{d_g^2}{N_g}
\ge
\frac{(\sum_gd_g)^2}{\sum_gN_g}.
\tag{12}
\]

Since

\[
\sum_gd_g=S
\]

and (2) holds,

\[
\boxed{
\mathcal P
:=
\sum_g\mathcal P_g
\ge
\frac{S^2}{D\,n^2}.
}
\tag{13}
\]

This is independent of the dyadic row scale. In particular no factor
\(G\), \(H\), number of active rows, or number of exact row colors is lost.

For the A05 heavy endpoint-disjoint cell,

\[
S=n^4E^{\rm disj}_{p,t}.
\tag{14}
\]

Hence a fixed-power cell with

\[
E^{\rm disj}_{p,t}\ge n^{-2+\eta-o(1)}
\]

has

\[
S\ge n^{2+\eta-o(1)}
\]

and therefore

\[
\boxed{
\mathcal P
\ge
n^{2+2\eta-o(1)}.
}
\tag{15}
\]

So the weighted cell automatically amplifies to a genuine two-edge Cartesian carrier.

## 4. Resolve every atom edge by the exact C02 turn code

For an ordered endpoint-disjoint atom \((r,s)\) on the same nonzero exact level \(t\), put

\[
\lambda(r,s)
=
\bigl(
J(r,s),
\Delta\Sigma(r,s),
\Delta\Tau(r,s)
\bigr).
\tag{16}
\]

Checkpoint C02-03 proves the local fibre theorem

\[
\boxed{
r,\ t,\ \lambda
\text{ fixed}
\Longrightarrow
\#\{s:\lambda(r,s)=\lambda\}
\le K,
\qquad
K=M^{o(1)}.
}
\tag{17}
\]

All first-prime, row, endpoint-disjoint, A02/B03 and support restrictions only reduce this count.

For fixed center \(r\), define

\[
L_\lambda(r)
=
\sum_{\substack{s\cap r=\varnothing\\
\lambda(r,s)=\lambda}}
\frac1{N_{h(s)}}.
\tag{18}
\]

Then

\[
L(r)=\sum_\lambda L_\lambda(r).
\tag{19}
\]

Because every \(N_h\ge1\), (17) gives

\[
\boxed{
L_\lambda(r)\le K.
}
\tag{20}
\]

## 5. Same-code wedges are only linear in the original mass

Let

\[
\mathcal P_{\rm same}
=
\sum_g\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
\sum_\lambda L_\lambda(r)^2.
\tag{21}
\]

Using (20),

\[
\sum_\lambda L_\lambda(r)^2
\le
K\sum_\lambda L_\lambda(r)
=
K L(r).
\]

Therefore, by (7),

\[
\begin{aligned}
\mathcal P_{\rm same}
&\le
K
\sum_g
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}L(r)\\
&=
K\sum_g\frac{d_g}{N_g}\\
&\le
K\sum_gd_g\\
&=
\boxed{KS}.
\end{aligned}
\tag{22}
\]

So a fixed C02 code cannot account for the quadratic Cartesian amplification.

## 6. Cross-code wedges carry every fixed-power excess

Let

\[
\mathcal P_{\rm cross}
=
\mathcal P-\mathcal P_{\rm same}.
\tag{23}
\]

Combining (13) and (22),

\[
\boxed{
\mathcal P_{\rm cross}
\ge
\frac{S^2}{D\,n^2}-KS.
}
\tag{24}
\]

If

\[
S\ge n^{2+\eta-o(1)}
\]

for fixed \(\eta>0\), while \(D,K=M^{o(1)}\), then

\[
\frac{S^2}{Dn^2}
\gg
KS
\]

by a factor \(n^{\eta-o(1)}\). Hence

\[
\boxed{
\mathcal P_{\rm cross}
\ge
n^{2+2\eta-o(1)}.
}
\tag{25}
\]

Every monomial counted here is a genuine triple of physical records

\[
(s,r,u)
\]

such that

\[
s\cap r=u\cap r=\varnothing
\]

and

\[
\boxed{
\lambda(r,s)\ne\lambda(r,u).
}
\tag{26}
\]

Thus the broad C02 code survives a completely row-normalized, multi-edge transport. It is not merely an unweighted support statement.

## 7. What has and has not been transferred

### Proved

A supercritical A05 fixed-\((p,t)\) endpoint-disjoint cell forces a supercritical **Cartesian wedge mass** with

- one genuine common middle record;
- two genuine endpoint-disjoint atom edges;
- exact original row factors on both edges;
- two distinct C02 codes.

No dyadic row pigeonhole is needed.

### Not yet proved

The outer records \(s,u\) need not be endpoint-disjoint from each other.

More importantly, a Cartesian wedge in the record-pair graph is not yet the same object as a consecutive path in A05's physical-root graph. B03's turn-vector decoder and B04's path voltage apply after the required role-switching/gluing into that physical graph.

So checkpoint 12 solves the **weighted broad-code transport to a genuine two-edge carrier**, but not the final Cartesian-to-physical path conversion.

## 8. Highest-value successor

Take the cross-code wedge mass (25) and apply the actual B09/A01 alternate pairing / role-switch map to the two atom edges **with their common middle record kept fixed**.

The target lemma is:

> either a polynomial fraction of (25) maps with bounded multiplicity to root-private length-two/three physical paths in one A05 fixed-\((p,t)\) role graph, preserving (11), or the failure produces a repeated physical-root / repeated-role concentration already payable by A05's shared-root covariance.

Once that is proved, the distinct C02 codes in (26) can be combined with:
- C02 rooted turn code;
- B03 exact turn-vector near-injectivity;
- B04 all-unity path voltage.

This is the current Cartesian-path interface.
