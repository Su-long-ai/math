# C03 checkpoint 24 — \(z=\Delta\Tau\) is a pure coboundary: Fourierizing it cannot improve any operator norm

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED no-go / dimension reduction. Scalar eighth remains OPEN.

Checkpoint 23 proves that the fixed-\((z,\eta)\) fourth-trace theorem cannot be summed by pretending the colour graphs are already orthogonal. One possible repair would be to insert an additional additive Fourier variable dual to
\[
z=\Delta\Tau.
\]

This checkpoint shows that such a repair cannot create any analytic saving.

The reason is exact:

\[
\boxed{
z(q,r)=\Tau(r)-\Tau(q)
}
\]
is a vertex coboundary.

Therefore the phase
\[
e(\alpha z(q,r))
\]
is a left/right diagonal gauge. It changes neither singular values nor any Schatten norm of the physical operator.

So \(z\) is useful only as a **support-refinement coordinate** for the \(K_{2,13}\) geometry. It is not a cancellation coordinate.

## 1. Exact gauge identity

Let \(E\) be any oriented physical record graph and let
\[
A(q,r)
\]
be any complex edge amplitude, including all original row weights, root phases, A02/B09 labels and arbitrary support deletions.

For
\[
z(q,r)=\Tau(r)-\Tau(q)
\]
and any additive frequency \(\alpha\), define
\[
A_\alpha(q,r)
=
A(q,r)e(\alpha z(q,r)).
\tag{1}
\]

Put
\[
D_\alpha(q,q)=e(\alpha\Tau(q)).
\]

Then
\[
\boxed{
A_\alpha
=
D_{-\alpha}\,A\,D_\alpha.
}
\tag{2}
\]

Indeed,
\[
(D_{-\alpha}AD_\alpha)(q,r)
=
e(-\alpha\Tau(q))
A(q,r)
e(\alpha\Tau(r))
=
A(q,r)e(\alpha z(q,r)).
\]

Since \(D_\alpha\) is diagonal unitary,
\[
\boxed{
\|A_\alpha\|_{2\to2}
=
\|A\|_{2\to2}.
}
\tag{3}
\]

More generally, for every Schatten exponent \(1\le s\le\infty\),
\[
\boxed{
\|A_\alpha\|_{S_s}
=
\|A\|_{S_s}.
}
\tag{4}
\]

Thus no Fourier average in \(z\) can lower the operator norm or fourth trace.

## 2. Rectangle holonomy in \(z\) is identically trivial

Take a rectangle with sources \(a,b\) and targets \(c,d\).

The additive \(z\)-holonomy is
\[
z_{ac}-z_{ad}-z_{bc}+z_{bd}.
\]

Using
\[
z_{xy}=\Tau_y-\Tau_x,
\]
we obtain
\[
\begin{aligned}
&(\Tau_c-\Tau_a)
-(\Tau_d-\Tau_a)
-(\Tau_c-\Tau_b)
+(\Tau_d-\Tau_b)\\
&=0.
\end{aligned}
\]

Hence
\[
\boxed{
z_{ac}-z_{ad}-z_{bc}+z_{bd}=0
}
\tag{5}
\]
for **every** rectangle, physical or abstract.

So even at the fourth-trace level, additive character orthogonality in \(z\) kills nothing: every rectangle has zero \(z\)-holonomy automatically.

This is stronger than saying that \(z\) was not present in the current Mellin phase. Even if one deliberately inserts a new \(z\)-Fourier transform, it is a pure gauge.

## 3. The same warning applies to any vertex-potential difference

The argument is general.

If an edge coordinate has the form
\[
\psi(q,r)=F(r)-F(q),
\]
then multiplying the physical matrix by
\[
e(\alpha\psi(q,r))
\]
is exactly diagonal unitary conjugation.

Therefore:

> A vertex-potential difference can refine support and can be useful in exact fibre theorems, but by itself it cannot change singular values or create operator cancellation.

This explains two recurring features of the current proof.

1. Exact shifts such as
   \[
   \tau=\Delta C_+
   \]
   are excellent combinatorial labels and admit strong fixed-shift fibre bounds.
2. The scalar \(\beta=0\) obstruction cannot be solved merely by attaching the Fourier phase of such a potential difference and then taking an operator norm.

The genuinely new coordinate must be non-coboundary.

## 4. Why fixed \(z\) was still useful

C04's fixed-\((z,\eta)\) theorem remains essential.

Fixing
\[
z=\Delta\Tau
\]
changes the **physical support**. Together with
\[
\eta=\Theta-\tau
\]
it gives the exact edge equation
\[
(k_1-k_0)^2-\frac{8\eta}{3}(\Sigma_1-\Sigma_0)=z^2,
\tag{6}
\]
from which C04 obtains:

- bounded source/target common-neighbour fibres;
- \(K_{2,13}\)-freeness after constant cluster collapse;
- the exact \(\Sigma\)-Jacobi rectangle holonomy.

So \(z\) is a strong algebraic slicing coordinate.

But once the fixed-\(z\) estimate has been proved, there is no separate harmonic saving available from the \(z\)-label itself.

This distinguishes two roles that must not be conflated:

\[
\boxed{
\text{support refinement}
\ne
\text{phase cancellation}.
}
\tag{7}
\]

## 5. Consequence for checkpoint 23's mixed-colour equation

Checkpoint 23 derives the mixed-colour Mellin survival condition
\[
\boxed{
\frac{u_{ac}u_{bd}}{u_{ad}u_{bc}}
\frac{\eta_{ac}\eta_{bd}}{\eta_{ad}\eta_{bc}}
=1,
}
\tag{8}
\]
where
\[
u=\Delta\Sigma.
\]

There is no \(z\)-factor in (8).

Checkpoint 24 shows that this omission cannot be repaired by adding an independent additive \(z\)-character: its rectangle holonomy is identically \(1\).

Therefore the global cross-colour residual is genuinely controlled by:

- the \(\Sigma\)-difference geometry;
- the affine-centre factor \(\eta\);
- or another non-coboundary invariant such as the C04 multi-level B04 voltage.

The \(z\)-coordinate should now be kept only inside physical fibre/codegree estimates.

## 6. Updated branch split

The current nonneutral branch should be organized as follows.

### Support labels

Keep
\[
(D,z,\text{row/A02/B09 labels})
\]
as exact combinatorial coordinates. They control multiplicity and common-neighbour geometry.

### Cancellation labels

Keep a genuinely non-coboundary coordinate before taking absolute values. The current candidates are:

1. the multiplicative affine-centre factor
   \[
   \eta=\Theta-\tau;
   \]
2. the full product phase
   \[
   W_\square=6u\eta;
   \]
3. C04's multi-level B04 voltage / triangle holonomy;
4. the paired B09 cofactor phases.

No new additive Fourier variable in \(z\) can replace these.

## 7. Interaction with the mixed-colour fourth trace

Suppose
\[
A=\sum_z A_z
\]
is the sum of fixed-\(z\) physical operators.

Because the \(z\)-masks overlap in row and column vertex sets, this is not a block diagonal sum.

Adding the gauge phases
\[
A_z\mapsto e(\alpha z)A_z
\]
does not alter the norm of their total physical operator; it only conjugates the whole matrix.

Thus a bound of the form
\[
\sum_z \|A_z\|_{S_4}^4
\]
cannot be upgraded to
\[
\left\|\sum_z A_z\right\|_{S_4}^4
\]
by \(z\)-Parseval.

The missing terms are exactly the mixed-\(z\), mixed-\(\eta\) rectangles already identified in checkpoint 23.

## 8. Successor

The integration frontier loses one fake degree of freedom.

Do **not** seek:

- a \(z\)-Fourier large sieve;
- \(z\)-character orthogonality;
- a direct-sum theorem based only on exact \(\Delta\Tau\).

Instead attack the cross-colour rectangles through the non-coboundary coordinate.

The sharp next statement is:

> after fixing the physical support labels needed for the \(K_{2,13}\) theorem, prove that the mixed-\(\eta\) holonomy equation from checkpoint 23 has target-scale weighted fourth moment, or map every supercritical mixed-\(\eta\) family to C04's nonzero multi-level B04 voltage with bounded multiplicity.

C04 checkpoint 17 already shows
\[
\text{fixed two-chord prefix + fixed voltage}
\Longrightarrow
O(n)\text{ closings},
\]
and fixing one closing exact switched level reduces this to \(M^{o(1)}\).

The next C03 audit should therefore check whether that closing switched level is already retained by the mixed-colour synchronized-book/wedge map. If yes, the non-coboundary branch may have a subpower closing fibre without any new harmonic variable.

## 9. Verdict

**PROVED:** \(z=\Delta\Tau\) is an exact additive coboundary and any \(z\)-Fourier phase is a diagonal unitary gauge.

**CONSEQUENCE:** \(z\) can control support but cannot create operator cancellation.

**NEXT:** audit the exact switched-level label in the mixed-colour \(\to\) multi-level-voltage transfer.
