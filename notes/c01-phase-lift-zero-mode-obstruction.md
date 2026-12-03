# C01 checkpoint — phase/lift support spread has a zero-mode obstruction

**Status: PROVED analytic no-go / route correction.**  
The scalar eighth remains OPEN.

This checkpoint follows the integrated fixed-inner support theorem
\[
\max\{\#\text{cofactor phases},\#\text{canonical lift differences}\}
\ge R\,M^{-o(1)}
\]
and the exact symplectic carry identity
\[
K=t/p=U_0V_1-U_1V_0.
\]

It shows that **support spread by itself cannot yield a power saving** by
simply Fourier/Mellin transforming the phase or lift coordinate.  The
unresolved positive fan load sits in the trivial/zero Fourier mode.  A
closing argument must therefore add a genuine multi-edge relation,
mean-zero subtraction, or cycle/codegree charge before invoking
orthogonality.

## 1. Abstract support-spread model

Let a fixed-inner fan carry nonnegative physical amplitudes
\[
w_\rho\ge0
\]
indexed injectively, up to \(M^{o(1)}\), by a spread coordinate \(\rho\).

The two cases supplied by the current C01 theorem are:

1. a multiplicative cofactor phase
   \[
   \rho=\lambda=a-a^{-1}\in\mathbf F_p;
   \]
2. an exact integer lift difference
   \[
   \rho=U_1-U_0=x'-y'.
   \]

After bounded/subpower fibre colouring, it is enough for this obstruction
to consider the injective case.

The positive fan mass to be bounded is
\[
\boxed{
S=\sum_{\rho\in\mathcal R}w_\rho.
}
\tag{1}
\]

## 2. Additive Fourier transform of a lift coordinate does not bound the zero mode

For an integer lift coordinate, embed the attained values in a finite
cyclic group \(\mathbf Z/Q\mathbf Z\) with \(Q\) larger than twice their
diameter, so there is no wrap-around collision.  Put
\[
\widehat w(s)=\sum_{\rho\in\mathcal R}w_\rho e_Q(s\rho).
\]
Parseval gives
\[
\boxed{
\frac1Q\sum_{s\bmod Q}|\widehat w(s)|^2
=
\sum_{\rho\in\mathcal R}|w_\rho|^2.
}
\tag{2}
\]

But the physical positive fan is exactly the zero frequency:
\[
\boxed{
S=\widehat w(0).
}
\tag{3}
\]

Consequently (2) alone gives no improvement over Cauchy:
\[
|S|^2
\le
|\mathcal R|\sum_\rho |w_\rho|^2.
\tag{4}
\]
Equality holds for constant weights \(w_\rho=1\).

Thus linearly many distinct lift values do **not** make the original
positive fan small.  Retaining the lift as a Hilbert coordinate merely
moves the fan size into the norm of the embedding of the zero-frequency
coefficient, exactly as in the exact-\(t\) duplication audit.

## 3. Mellin transform of a nonzero phase has the same obstruction

Restrict first to nonzero phase values; zero phase is a separate bounded
algebraic cell in the cleaned generic sector.  For
\(\mathcal R\subset\mathbf F_p^\times\), define
\[
\widetilde w(\chi)
=
\sum_{\rho\in\mathcal R}w_\rho\chi(\rho).
\]
Character orthogonality gives
\[
\boxed{
\frac1{p-1}
\sum_{\chi}
|\widetilde w(\chi)|^2
=
\sum_{\rho\in\mathcal R}|w_\rho|^2.
}
\tag{5}
\]

Again the physical positive fan is the trivial character:
\[
\boxed{
S=\widetilde w(\mathbf 1).
}
\tag{6}
\]
Hence
\[
|S|^2
\le
|\mathcal R|\sum_\rho|w_\rho|^2,
\tag{7}
\]
with equality for constant weights.

Therefore a large phase support does not by itself convert the original
positive fan into nontrivial-character cancellation.

This is independent of the fact that
\[
a\mapsto a-a^{-1}
\]
has fibres at most two.  Small phase fibres prove support spread; they do
not remove the trivial Mellin mode.

## 4. Why the B09 Jacobi/Bessel operator does not contradict the no-go

B09 proves a sharp local estimate on one affine phase line
\[
g\lambda+\rho\mu=S\ne0:
\]
after bounded-fibre graph colouring the phase map is a partial monomial
unitary, and arbitrary incomplete physical support obeys the no-loss
Bessel contraction.

That theorem is compatible with (5)--(7).  A contraction controls the
\(\ell^2\) norm of phase-labelled coefficients; it does not assert that
their unphased scalar sum is smaller than its trivial-character
coefficient.

Likewise the complete Jacobi identity has modulus one for a
**complete** phase line, but the physical root set occupies an arbitrary
incomplete subset.  Completing that subset would be an invalid
pseudorandomness assumption.

So the current high-direction / phase-rich C01 branch cannot be closed
merely by saying “there are many Jacobi phases” and then invoking B09
phase orthogonality.

## 5. Symplectic carry Fourier transform has the same zero-mode issue

The canonical lift code satisfies
\[
K=\omega(L_0,L_1)
=U_0V_1-U_1V_0.
\]
The exact carry match in a covariance atom is
\[
K_++K_-=0.
\tag{8}
\]

The standard circle identity
\[
1_{K_++K_-=0}
=
\int_{\mathbf T}e(\theta K_+)e(\theta K_-)\,d\theta
\tag{9}
\]
is exact and useful for factorization.  However, applying Cauchy after
(9) produces the exact determinant-energy second moment.  It does not
reduce the endpoint replication caused by one endpoint participating in
many distinct \(K\)'s.  In the singleton-\(K\) fan model, Fourier
orthogonality on the \(K\)-side is perfect while the fixed endpoint is
replicated once for every \(K\), exactly the checkpoint
\`c01-exact-t-direct-sum-duplication-audit.md\` phenomenon.

Thus “symplectic Fourier transform” alone is also tautological.

## 6. The correct place where orthogonality could become useful

A power saving can only occur after some additional physical relation
removes or controls the zero mode.  Three legitimate mechanisms remain:

1. **cycle/voltage relation:** a closed physical cycle imposes a signed
   relation among the exact line lifts, such as B01's proved
   \[
   p\sum_i\varepsilon_i\frac{U_i}{k_i-m_i}
   =
   \sum_i\varepsilon_i\frac{k_i h_i}{k_i-m_i};
   \]
2. **coarse-state codegree:** two different projected vertices share a
   genuinely coarse B03 state, creating a \(C_4/\theta\) configuration
   before the state is over-refined;
3. **mean-zero/signed coefficient:** an operator identity subtracts the
   trivial character or zero additive frequency before absolute values.

Without one of these, phase/lift cardinality is only a support theorem.

## 7. Interaction with the \(p\equiv11\pmod{12}\) cleanup

The prime-pool restriction
\[
p\equiv11\pmod{12}
\]
removes the finite nontrivial split-slope lane from the latest C01
direction-height dichotomy.  Therefore on the current generic small-row
box the pointwise residual is genuinely high-direction/phase-rich.

The present no-go says that this simplification does **not** finish the
problem: the remaining branch must be converted into a multi-edge
constraint.  There is no second pointwise phase-count theorem to prove.

## 8. Durable route decision

**RULED OUT as a closing step:**
- “many phases \(\Rightarrow\) Mellin cancellation” with no mean-zero
  input;
- “many lift values \(\Rightarrow\) additive Fourier cancellation” with
  no cycle relation;
- “many exact carries \(\Rightarrow\) symplectic Fourier cancellation”
  without charging endpoint replication.

**NEXT.**  Work on the first genuine multi-edge object supplied by the
existing architecture: the A05 fixed-chord multi-carry fan together with
its endpoint-disjoint other-row witnesses.  In the one-line carry-rich
branch, combine
\[
j'V_i+\widetilde U_i\widetilde q_i
-\widetilde j'_i\widetilde V_i=Uq
\]
with a second witness / cycle closure before taking absolute values.  In
the phase-rich branch, retain the phase only after such a coarse
two-state/cycle relation has been formed.

No global STATUS/HANDOFF file is edited.
