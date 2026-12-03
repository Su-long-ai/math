# C02 checkpoint 09 — dyadic row weights amplify the fixed-\(J\) saving by \(GH\)

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED fixed-ratio dyadic transfer. Scalar eighth remains open.

Checkpoint 08 upgrades the genuine A01 first-prime average of one exact
nonzero potential difference \(J\) to
\[
\|\overline V\|_{2,J}^2\ll n^{-4+o(1)}.
\]
On a dyadic original-row block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
the reciprocal weights yield one more explicit factor \(1/(GH)\).
Thus a \(J\)-menu of size \(nGH\), not merely \(n\), is already at the
fixed-ratio target.

This couples C02's broad-\(J\) residual directly to C01's live small-row
box.

## 1. A fixed first prime and a fixed nonzero \(J\) contain only \(n^{2+o(1)}\) physical pairs

Work after the depressed-cubic normalization
\[
P_\kappa(x)=x^3+\kappa x.
\]
For one signed four-root record \(q\), write
\[
t=D(q),\qquad h=h(q),\qquad
\Psi(q)=\frac{h^4+4\kappa h^2-4th}{3}.
\]
For a same-level pair \(q,q'\), put
\[
J=\Psi(q)-\Psi(q'),\qquad
\delta=h-h'.
\]
On the off-diagonal \(J\ne0\),
\[
\delta\mid3J
\tag{1}
\]
and
\[
4t
=
(2h-\delta)\bigl(h^2+(h-\delta)^2+4\kappa\bigr)
-\frac{3J}{\delta}.
\tag{2}
\]

Fix one usable first prime \(p\) and one exact \(J\ne0\).
Every live A01 record satisfies
\[
p\mid t.
\]
For each divisor \(\delta\mid3J\), (2) therefore gives the cubic congruence
\[
(2h-\delta)\bigl(h^2+(h-\delta)^2+4\kappa\bigr)
\equiv
\frac{3J}{\delta}
\pmod p.
\tag{3}
\]
Its leading coefficient in \(h\) is \(4\), so for sufficiently large
first primes it has at most three residue classes modulo \(p\).

At fixed ratio,
\[
p=M^{1-o(1)},\qquad |h|=O(M),
\]
so each residue class has only \(M^{o(1)}\) integer lifts in the physical
range.  Also
\[
\tau(3|J|)=M^{o(1)}
\]
because \(J\) has polynomial height.  Consequently only
\[
M^{o(1)}
\]
defect pairs \((h,h-\delta)\) occur in the entire \(p,J\)-slice, even
though the exact level \(t\) is allowed to vary.

For every live \(t\ne0\), C02's fixed-\((t,h)\) theorem gives
\[
c_t(h)\ll M^{o(1)}n.
\]
Hence
\[
\boxed{
A_p(J)
:=
\#\{(q,q'):p\mid t(q)=t(q')\ne0,\ J(q,q')=J\}
\ll
M^{o(1)}n^2.
}
\tag{4}
\]

All endpoint-disjointness, first-prime injectivity, A02/B03 labels and B09
phase restrictions only thin this set.

## 2. Insert one dyadic row block

Restrict the first record to an original A01 row with
\[
N_g\asymp G
\]
and the second to a row with
\[
N_h\asymp H.
\]
The genuine covariance weight is
\[
\frac1{N_gN_h}\ll\frac1{GH}.
\]
Therefore the weighted fixed-\((p,J)\) mass satisfies
\[
\boxed{
\mathcal F_{p;G,H}(J)
\ll
\frac{n^{2+o(1)}}{GH}.
}
\tag{5}
\]

No row population has been replaced by a crossed-row population; (5) is
the original A01 normalization.

## 3. Prime-average norm of one \(J\) on the block

Let
\[
N_{\rm pr}=n^{2-o(1)}
\]
be the number of first-range primes at fixed ratio.  Summing the crude
per-prime estimate (5) is already enough:
\[
\sum_p\mathcal F_{p;G,H}(J)
\ll
\frac{n^{4+o(1)}}{GH}.
\tag{6}
\]
(The bounded first-prime overlap of one exact nonzero \(t\) is compatible
with and can only improve this estimate.)

The original conditional covariance contributes the outer factor \(n^{-4}\).
For the first-prime average
\[
\overline V_{G,H}
=
\frac1{N_{\rm pr}}\sum_pV_{p;G,H},
\]
bounded prime-support overlap/Parseval gives
\[
\begin{aligned}
\|\overline V_{G,H}\|_{2,J}^2
&\ll
\frac{n^{-4}}{N_{\rm pr}^2}
\sum_p\mathcal F_{p;G,H}(J)\\
&\ll
\boxed{
\frac{n^{-4+o(1)}}{GH}.
}
\end{aligned}
\tag{7}
\]

This is the dyadic refinement of checkpoint 08.

## 4. Menus up to \(nGH\) are paid

For any exact nonzero menu \(\mathcal J\), positivity gives
\[
\|\overline V_{G,H}\|_{2,\mathcal J}^2
\ll
|\mathcal J|\frac{n^{-4+o(1)}}{GH}.
\tag{8}
\]
The fixed-ratio target is \(n^{-3+o(1)}\).  Hence
\[
\boxed{
|\mathcal J|
\le n\,GH\,n^{-o(1)}
\quad\Longrightarrow\quad
\|\overline V_{G,H}\|_{2,\mathcal J}^2
\ll n^{-3+o(1)}.
}
\tag{9}
\]

More quantitatively, if one dyadic block contributes
\[
n^{-3+\eta-o(1)}
\]
for some fixed \(\eta>0\), then its surviving exact nonzero \(J\)-support
must have size at least
\[
\boxed{
n^{1+\eta-o(1)}GH.
}
\tag{10}
\]

Thus small rows do not make the \(J\)-dispersion requirement weaker; their
reciprocal weights quantify exactly how much \(J\)-support is needed.

## 5. Interaction with the current C01 box

Main's latest C01 reduction permits
\[
G\ge H,\qquad G^2H<n^{2+o(1)}.
\]
Checkpoint 09 says that a live block in this box may additionally assume
\[
\#J_{\rm live}
>
n^{1-o(1)}GH
\tag{11}
\]
at target scale, and
\[
\#J_{\rm live}
\ge
n^{1+\eta-o(1)}GH
\tag{12}
\]
on an \(n^\eta\)-supercritical block.

Examples:
- \(G,H=O(1)\): recover the near-linear \(J\)-spread of checkpoint 08.
- \(G\asymp H\asymp R\): a survivor needs \(>nR^2\) exact \(J\)'s.
- Near the closed balanced boundary \(R=n^{2/3-o(1)}\), the formal
  requirement is \(>n^{7/3-o(1)}\) exact \(J\)-values before the C01
  reverse-degree estimate itself takes over.

No claim is made that the ambient \(J\)-range is too small; (11) is a
structural lower bound, not yet a contradiction.

## 6. Interface with anchored C04/B03

In C04's legitimate fixed-anchor incidence graph, one B03 state has support
on at most
\[
\Delta=4
\]
projected defects \(h\).  Therefore one pair of distinct refined states
can support rectangles on at most
\[
\binom42=6
\]
projected-defect pairs, hence on at most six values of
\[
J=\psi_t(h)-\psi_t(h').
\tag{13}
\]

This observation is safe because it does **not** refine the common C04 state
by \(J\); it only colors the already-existing projected-vertex pair after
the incidence graph has been built.

Consequently, any charged C04 representation that covers a surviving
dyadic block with the \(J\)-support required by (10) must involve at least
\[
\boxed{
n^{1+\eta-o(1)}GH
}
\tag{14}
\]
distinct anchored state-pairs up to the harmless factor six.

This is a support statement, not yet a bound for the quartic rectangle mass
\(Q\).  It avoids the retracted error of replacing the coarse B03 state by
a fine code that already determines \(h\).

## 7. Successor

The useful next theorem can now be targeted at **many state-pairs**, not at
one fixed \(J\):

> In the C01 small-row box, charge the C03 rooted incidences to legitimate
> anchored B03 states.  Use B01 phase-or-lift spread to show that
> \(n^{1+\eta}GH\) distinct state-pairs cannot all contribute coherently to
> the same row-normalized square function, unless a phase-rich Hilbert
> coordinate already yields the desired orthogonality.

Fixed-\(J\) estimates and small \(J\)-menus are now exhausted; the survivor
is both row-small and \(J\)-superbroad.
